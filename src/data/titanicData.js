export const TRAIN_COLUMNS = [
  'PassengerId', 'Survived', 'Pclass', 'Name', 'Sex', 'Age',
  'SibSp', 'Parch', 'Ticket', 'Fare', 'Cabin', 'Embarked',
];

export const TRAIN_ROWS = [
  ['1', '0', '3', 'Braund, Mr. Owen Harris', 'male', '22.0', '1', '0', 'A/5 21171', '7.2500', 'NaN', 'S'],
  ['2', '1', '1', 'Cumings, Mrs. John Bradley (Florence Briggs Thayer)', 'female', '38.0', '1', '0', 'PC 17599', '71.2833', 'C85', 'C'],
  ['3', '1', '3', 'Heikkinen, Miss. Laina', 'female', '26.0', '0', '0', 'STON/O2. 3101282', '7.9250', 'NaN', 'S'],
  ['...', '...', '...', '...', '...', '...', '...', '...', '...', '...', '...', '...'],
  ['889', '1', '1', 'Behr, Mr. Karl Howell', 'male', '26.0', '0', '0', '111369', '30.0000', 'C148', 'C'],
  ['890', '1', '1', 'Behr, Mr. Karl Howell', 'male', '26.0', '0', '0', '111369', '30.0000', 'C148', 'C'],
  ['891', '0', '3', 'Dooley, Mr. Patrick', 'male', '32.0', '0', '0', '370376', '7.7500', 'NaN', 'Q'],
];

export const TEST_COLUMNS = [
  'PassengerId', 'Pclass', 'Name', 'Sex', 'Age',
  'SibSp', 'Parch', 'Ticket', 'Fare', 'Cabin', 'Embarked',
];

export const TEST_ROWS = [
  ['892', '3', 'Kelly, Mr. James', 'male', '34.5', '0', '0', '330911', '7.8292', 'NaN', 'Q'],
  ['893', '3', 'Wilkes, Mrs. James (Ellen Needs)', 'female', '47.0', '1', '0', '363272', '7.0000', 'NaN', 'S'],
  ['894', '2', 'Myles, Mr. Thomas Francis', 'male', '62.0', '0', '0', '240276', '9.6875', 'NaN', 'Q'],
  ['...', '...', '...', '...', '...', '...', '...', '...', '...', '...', '...'],
  ['1307', '3', 'Saether, Mr. Simon Sivertsen', 'male', '38.5', '0', '0', 'SOTON/O.Q. 3101262', '7.2500', 'NaN', 'S'],
  ['1308', '3', 'Ware, Mr. Frederick', 'male', 'NaN', '0', '0', '359309', '8.0500', 'NaN', 'S'],
  ['1309', '3', 'Peter, Master. Michael J', 'male', 'NaN', '1', '1', '2668', '22.3583', 'NaN', 'C'],
];

export const CODE_SNIPPETS = {
  imports: String.raw`import pandas as pd # For Data Manipulation
import numpy as np # For Numerical Operations
from sklearn.model_selection import train_test_split # Split dataset for training and validation
from sklearn.metrics import mean_absolute_error, r2_score, mean_squared_error # Model evaluation
from catboost import CatBoostRegressor # Machine Learning model`,

  checkNulls: String.raw`# Reading CSV file
df = pd.read_csv('train.csv')

print(df.isnull().sum())`,

  nullsOutput: String.raw`PassengerId      0
Survived         0
Pclass           0
Name             0
Sex              0
Age            177
SibSp            0
Parch            0
Ticket           0
Fare             0
Cabin          687
Embarked         2
dtype: int64`,

  dropCabin: String.raw`# Dropping Cabin column (inplace=True applies the change directly)
df.drop(columns=['Cabin'], inplace=True)`,

  fillEmbarked: String.raw`# Calculating mode for Embarked column and replacing missing values
print(df['Embarked'].value_counts()) # 'S' is the most repeated value
df['Embarked'] = df['Embarked'].fillna('S')`,

  nullsAfterOutput: String.raw`PassengerId      0
Survived         0
Pclass           0
Name             0
Sex              0
Age            177
SibSp            0
Parch            0
Ticket           0
Fare             0
Embarked         0
dtype: int64`,

  extractTitle: String.raw`# Adding new column 'Title'
pd.set_option('display.max_rows', None)

df['Title'] = None
df['Title'] = df['Name'].str.extract('(Mr\.)')
print(df['Title'].value_counts())
print(df['Title'].isnull().value_counts())

# Repeated until capturing all titles:
df['Title'] = df['Name'].str.extract(
    '(Mr\.|Mrs\.|Miss|Dr\.|Master\.|Rev\.|Col\.|Major\.|Mlle\.|Jonkheer\.|Countess\. of|Mme\.|Don\.|Ms\.|Lady\.|Sir\.|Capt\.)'
)
print(df['Title'].value_counts())
print(df['Title'].isnull().value_counts()) # Should have no null values left

df['Title'] = df['Title'].str.replace('.', '')`,

  cleanTickets: String.raw`# Check initial ticket groups
print('Initial Ticket Groups:\n', df['Ticket'].value_counts())

# Isolate numeric-only tickets
booleanMaskForNumbers = pd.to_numeric(df['Ticket'], errors='coerce').notna()
print('Numeric Tickets:\n', df.loc[booleanMaskForNumbers, ['Ticket']].count())

df['NewTicket'] = None
df.loc[booleanMaskForNumbers, ['NewTicket']] = 'NUMERIC-TICKETS'

def get_unfiltered_values(reverse=False):
    if not reverse:
        return df['NewTicket'].isnull()
    return ~df['NewTicket'].isnull()

def show_unfiltered_values(reverse=False):
    if not reverse:
        print('Unfiltered values:\n', df.loc[get_unfiltered_values(), ['Ticket', 'NewTicket']])
    else:
        print('Filtered values:\n', df.loc[get_unfiltered_values(reverse=True), ['Ticket', 'NewTicket']])

# Categorical grouping by ticket prefix
rules = [
    ('PC', df['Ticket'].str.contains('PC', case=False)),
    ('SC/PARIS', df['Ticket'].str.contains('PARIS', case=False)),
    ('CA', df['Ticket'].str.contains('C', case=False) & df['Ticket'].str.contains('A', case=False) & ~df['Ticket'].str.contains('S', case=False)),
    ('STON/02', (df['Ticket'].str.contains('SOTON', case=False) & ~df['Ticket'].str.contains('C', case=False)) | df['Ticket'].str.contains('STON', case=False)),
    ('SOC', df['Ticket'].str.contains('S', case=False) & df['Ticket'].str.contains('O', case=False) & df['Ticket'].str.contains('C', case=False) & ~df['Ticket'].str.contains('A|W', case=False)),
    ('SOPP', df['Ticket'].str.contains('S', case=False) & df['Ticket'].str.contains('O', case=False) & df['Ticket'].str.contains('P', case=False)),
    ('A5/A4', df['Ticket'].str.contains('A') & df['Ticket'].str.contains('5')),
    ('FCC', df['Ticket'].str.contains('F', case=False) & ~df['Ticket'].str.contains('A', case=False)),
    ('WC', df['Ticket'].str.contains('W', case=False) & df['Ticket'].str.contains('C', case=False) & ~df['Ticket'].str.contains('SCO', case=False)),
    ('PP', df['Ticket'].str.contains('P', case=False) & ~df['Ticket'].str.contains('S', case=False) & ~df['Ticket'].str.contains('W', case=False)),
    ('A5/A4', df['Ticket'].str.contains('A', case=False) & ~df['Ticket'].str.contains('F', case=False) & ~df['Ticket'].str.contains('SOTON') & ~df['Ticket'].str.contains('C')),
    ('LINE', df['Ticket'].str.contains('LINE')),
    ('C', df['Ticket'].str.contains('C', case=False) & ~df['Ticket'].str.contains('S', case=False)),
    ('WEP', df['Ticket'].str.contains('W', case=False) & df['Ticket'].str.contains('E', case=False) & df['Ticket'].str.contains('P', case=False)),
    ('SW/PP', df['Ticket'].str.contains('S', case=False) & df['Ticket'].str.contains('W', case=False) & df['Ticket'].str.contains('P', case=False)),
]

for label, mask in rules:
    df.loc[get_unfiltered_values() & mask, 'NewTicket'] = label

df.loc[get_unfiltered_values(), 'NewTicket'] = 'OTHER/STRINGS'
show_unfiltered_values()`,

  trainModel: String.raw`# Save original DataFrame for later
originalDF = df

# Select relevant features and drop missing ages
df = df[['Survived', 'Pclass', 'Sex', 'Age', 'SibSp', 'Parch', 'Fare', 'Embarked', 'Title', 'NewTicket']]
df = df[df['Age'].notnull()]

# Initial CatBoost Regressor (all candidate features)
x = df[['Survived', 'Pclass', 'Sex', 'SibSp', 'Parch', 'Fare', 'Embarked', 'Title', 'NewTicket']]
y = df['Age']
catColumns = ['Survived', 'Pclass', 'Sex', 'SibSp', 'Parch', 'Embarked', 'Title', 'NewTicket']

xTrain, xTest, yTrain, yTest = train_test_split(x, y, test_size=0.2, random_state=42)

model = CatBoostRegressor(
    iterations=500,
    learning_rate=0.03,
    depth=10,
    random_state=42,
    verbose=0,
)
model.fit(xTrain, yTrain, cat_features=catColumns)
print(model.get_feature_importance(prettified=True))

# Refined model using top features
newDF = originalDF[['Survived', 'Pclass', 'Sex', 'Age', 'SibSp', 'Parch', 'Fare', 'Embarked', 'Title', 'NewTicket']]
newDF = newDF[newDF['Age'].notnull()]

x = newDF[['Title', 'Pclass', 'Parch', 'Embarked', 'SibSp', 'Fare', 'NewTicket']]
y = newDF['Age']
catColumns = ['Title', 'Pclass', 'Parch', 'Embarked', 'SibSp', 'NewTicket']

xTrain, xTest, yTrain, yTest = train_test_split(x, y, test_size=0.2, random_state=42)

model = CatBoostRegressor(
    iterations=500,
    learning_rate=0.03,
    depth=10,
    random_state=42,
    verbose=0,
)
model.fit(xTrain, yTrain, cat_features=catColumns)
yPred = model.predict(xTest)

mae = mean_absolute_error(yTest, yPred)
rmse = np.sqrt(mean_squared_error(yTest, yPred))
r2 = r2_score(yTest, yPred)

print(f"Mean Absolute Error (MAE): {mae:.2f}")
print(f"Root Mean Squared Error (RMSE): {rmse:.2f}")
print(f"R-squared (R²): {r2:.2f}")`,

  evalOutput: String.raw`Regression Model Evaluation

Mean Absolute Error (MAE): 7.72
On average, our age prediction is off by 7.72 years

Root Mean Squared Error (RMSE): 9.85

R-squared (R²): 0.48
Our model explains 47.69% of the variance in the age data`,

  retrainSave: String.raw`# Retrain model with the full dataset
model.fit(x, y, cat_features=catColumns)
print('Final Model has been trained')

# Predict missing ages
nullAges = originalDF.loc[originalDF['Age'].isnull(), :]
x = nullAges[['Title', 'Pclass', 'Parch', 'Embarked', 'SibSp', 'Fare', 'NewTicket']]
yPred = model.predict(x)

# Assign predicted ages back to the original DataFrame
originalDF.loc[x.index, 'Age'] = yPred

# Save model and cleaned dataset
model.save_model('AgeRegressor.cbm')
originalDF.to_csv('Data Frame Cleaned.csv')`,
};