export const PYTHON_PROJECTS = [
  {
    id: 'titanic',
    step: '01',
    title: 'Titanic Python Code',
    category: 'MACHINE LEARNING · CATBOOST & OPTUNA',
    summary:
      'End-to-end Python scripts for the Kaggle Titanic competition: feature engineering, CatBoost age imputation, Optuna hyperparameter tuning (0.8417 CV accuracy), and final submission (0.78229 Kaggle score).',
    githubUrl: 'https://github.com/AdrianHF/Titanic-Data-Exploration',
    relatedRoute: '/ship',
    relatedLabel: 'Read case study →',
    files: [
      {
        id: 'data-transformation',
        name: 'Data Transformation.py',
        description:
          'Prepares the train.csv dataset for modeling: drops Cabin, imputes Embarked, extracts Title and NewTicket categories, and trains a CatBoostRegressor to predict missing ages.',
        code: String.raw`import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.metrics import mean_absolute_error, r2_score, mean_squared_error
from catboost import CatBoostRegressor

# Reading CSV file
df = pd.read_csv('train.csv')
print('Null values in Data Frame:\n', df.isnull().sum())

# Dropping cabin column
df.drop(columns=['Cabin'], inplace=True)

# Calculating mode for Embarked column and replacing missing values
print('Most repeated value in Embarked column:\n', df['Embarked'].value_counts())
df['Embarked'] = df['Embarked'].fillna('S')

# Adding new column 'Title'
pd.set_option('display.max_rows', None)
df['Title'] = df['Name'].str.extract(
    '(Mr\.|Mrs\.|Miss|Dr\.|Master\.|Rev\.|Col\.|Major\.|Mlle\.|Jonkheer\.|Countess\. of|Mme\.|Don\.|Ms\.|Lady\.|Sir\.|Capt\.)'
)
df['Title'] = df['Title'].str.replace('.', '')

# Isolate numeric-only tickets
booleanMaskForNumbers = pd.to_numeric(df['Ticket'], errors='coerce').notna()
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

# Categorical ticket grouping
tempBooleanMask = df['Ticket'].str.contains('PC', case=False)
df.loc[get_unfiltered_values() & tempBooleanMask, 'NewTicket'] = 'PC'

tempBooleanMask = df['Ticket'].str.contains('PARIS', case=False)
df.loc[get_unfiltered_values() & tempBooleanMask, 'NewTicket'] = 'SC/PARIS'

tempBooleanMask = (
    df['Ticket'].str.contains('C', case=False)
    & df['Ticket'].str.contains('A', case=False)
    & ~df['Ticket'].str.contains('S', case=False)
)
df.loc[get_unfiltered_values() & tempBooleanMask, 'NewTicket'] = 'CA'

tempBooleanMask = (
    (df['Ticket'].str.contains('SOTON', case=False) & ~df['Ticket'].str.contains('C', case=False))
    | df['Ticket'].str.contains('STON', case=False)
)
df.loc[get_unfiltered_values() & tempBooleanMask, 'NewTicket'] = 'STON/02'

tempBooleanMask = (
    df['Ticket'].str.contains('S', case=False)
    & df['Ticket'].str.contains('O', case=False)
    & df['Ticket'].str.contains('C', case=False)
    & ~df['Ticket'].str.contains('A|W', case=False)
)
df.loc[get_unfiltered_values() & tempBooleanMask, 'NewTicket'] = 'SOC'

tempBooleanMask = (
    df['Ticket'].str.contains('S', case=False)
    & df['Ticket'].str.contains('O', case=False)
    & df['Ticket'].str.contains('P', case=False)
)
df.loc[get_unfiltered_values() & tempBooleanMask, 'NewTicket'] = 'SOPP'

tempBooleanMask = df['Ticket'].str.contains('A') & df['Ticket'].str.contains('5')
df.loc[get_unfiltered_values() & tempBooleanMask, 'NewTicket'] = 'A5/A4'

tempBooleanMask = df['Ticket'].str.contains('F', case=False) & ~df['Ticket'].str.contains('A', case=False)
df.loc[get_unfiltered_values() & tempBooleanMask, 'NewTicket'] = 'FCC'

tempBooleanMask = (
    df['Ticket'].str.contains('W', case=False)
    & df['Ticket'].str.contains('C', case=False)
    & ~df['Ticket'].str.contains('SCO', case=False)
)
df.loc[get_unfiltered_values() & tempBooleanMask, 'NewTicket'] = 'WC'

tempBooleanMask = (
    df['Ticket'].str.contains('P', case=False)
    & ~df['Ticket'].str.contains('S', case=False)
    & ~df['Ticket'].str.contains('W', case=False)
)
df.loc[get_unfiltered_values() & tempBooleanMask, 'NewTicket'] = 'PP'

tempBooleanMask = (
    df['Ticket'].str.contains('A', case=False)
    & ~df['Ticket'].str.contains('F', case=False)
    & ~df['Ticket'].str.contains('SOTON')
    & ~df['Ticket'].str.contains('C')
)
df.loc[get_unfiltered_values() & tempBooleanMask, 'NewTicket'] = 'A5/A4'

tempBooleanMask = df['Ticket'].str.contains('LINE')
df.loc[get_unfiltered_values() & tempBooleanMask, 'NewTicket'] = 'LINE'

tempBooleanMask = df['Ticket'].str.contains('C', case=False) & ~df['Ticket'].str.contains('S', case=False)
df.loc[get_unfiltered_values() & tempBooleanMask, 'NewTicket'] = 'C'

tempBooleanMask = (
    df['Ticket'].str.contains('W', case=False)
    & df['Ticket'].str.contains('E', case=False)
    & df['Ticket'].str.contains('P', case=False)
)
df.loc[get_unfiltered_values() & tempBooleanMask, 'NewTicket'] = 'WEP'

tempBooleanMask = (
    df['Ticket'].str.contains('S', case=False)
    & df['Ticket'].str.contains('W', case=False)
    & df['Ticket'].str.contains('P', case=False)
)
df.loc[get_unfiltered_values() & tempBooleanMask, 'NewTicket'] = 'SW/PP'

df.loc[get_unfiltered_values(), 'NewTicket'] = 'OTHER/STRINGS'
show_unfiltered_values()

# Save original DataFrame for later
originalDF = df

# Initial CatBoost Regressor to evaluate feature importance
df = df[['Survived', 'Pclass', 'Sex', 'Age', 'SibSp', 'Parch', 'Fare', 'Embarked', 'Title', 'NewTicket']]
df = df[df['Age'].notnull()]

x = df[['Survived', 'Pclass', 'Sex', 'SibSp', 'Parch', 'Fare', 'Embarked', 'Title', 'NewTicket']]
y = df['Age']
catColumns = ['Survived', 'Pclass', 'Sex', 'SibSp', 'Parch', 'Embarked', 'Title', 'NewTicket']

xTrain, xTest, yTrain, yTest = train_test_split(x, y, test_size=0.2, random_state=42)

model = CatBoostRegressor(iterations=500, learning_rate=0.03, depth=10, random_state=42, verbose=0)
model.fit(xTrain, yTrain, cat_features=catColumns)
print(model.get_feature_importance(prettified=True))

# Refined model using selected features
newDF = originalDF[['Survived', 'Pclass', 'Sex', 'Age', 'SibSp', 'Parch', 'Fare', 'Embarked', 'Title', 'NewTicket']]
newDF = newDF[newDF['Age'].notnull()]

x = newDF[['Title', 'Pclass', 'Parch', 'Embarked', 'SibSp', 'Fare', 'NewTicket']]
y = newDF['Age']
catColumns = ['Title', 'Pclass', 'Parch', 'Embarked', 'SibSp', 'NewTicket']

xTrain, xTest, yTrain, yTest = train_test_split(x, y, test_size=0.2, random_state=42)
model = CatBoostRegressor(iterations=500, learning_rate=0.03, depth=10, random_state=42, verbose=0)
model.fit(xTrain, yTrain, cat_features=catColumns)
yPred = model.predict(xTest)

mae = mean_absolute_error(yTest, yPred)
rmse = np.sqrt(mean_squared_error(yTest, yPred))
r2 = r2_score(yTest, yPred)

print("\nRegression Model Evaluation\n")
print(f"Mean Absolute Error (MAE): {mae:.2f}")
print(f"Root Mean Squared Error (RMSE): {rmse:.2f}")
print(f"R-squared (R²): {r2:.2f} ({r2:.2%})")

# Retrain on full dataset and impute missing ages
model.fit(x, y, cat_features=catColumns)
nullAges = originalDF.loc[originalDF['Age'].isnull(), :]
originalDF.loc[nullAges.index, 'Age'] = model.predict(
    nullAges[['Title', 'Pclass', 'Parch', 'Embarked', 'SibSp', 'Fare', 'NewTicket']]
)

model.save_model('AgeRegressor.cbm')
originalDF.to_csv('Data Frame Cleaned.csv')`,
      },
      {
        id: 'dt-test',
        name: 'DT TEST.py',
        description:
          'Applies the same cleaning and feature-engineering pipeline to test.csv, handles missing Fare/Title edge cases, and predicts missing ages using AgeRegressor.cbm.',
        code: String.raw`from catboost import CatBoostRegressor
import pandas as pd

# Apply the same cleaning steps to test.csv
df = pd.read_csv('test.csv')
print('Null values in Data Frame:\n', df.isnull().sum())

df.drop(columns=['Cabin'], inplace=True)
df['Embarked'] = df['Embarked'].fillna('S')

pd.set_option('display.max_rows', None)
df['Title'] = df['Name'].str.extract(
    '(Mr\.|Mrs\.|Miss|Dr\.|Master\.|Rev\.|Col\.|Major\.|Mlle\.|Jonkheer\.|Countess\. of|Mme\.|Don\.|Ms\.|Lady\.|Sir\.|Capt\.)'
)
df['Title'] = df['Title'].str.replace('.', '')

booleanMaskForNumbers = pd.to_numeric(df['Ticket'], errors='coerce').notna()
df['NewTicket'] = None
df.loc[booleanMaskForNumbers, ['NewTicket']] = 'NUMERIC-TICKETS'

def get_unfiltered_values(reverse=False):
    if not reverse:
        return df['NewTicket'].isnull()
    return ~df['NewTicket'].isnull()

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

# Handle edge cases found in test.csv
df.loc[df['Fare'].isnull(), 'Fare'] = df['Fare'].mean()
df.loc[df['Title'].isnull(), 'Title'] = 'Dona'

# Predict missing ages using the trained regressor
model = CatBoostRegressor()
model.load_model('AgeRegressor.cbm')

nullAges = df.loc[df['Age'].isnull(), :]
x = nullAges[['Title', 'Pclass', 'Parch', 'Embarked', 'SibSp', 'Fare', 'NewTicket']]
df.loc[x.index, 'Age'] = model.predict(x)

df.to_csv('TEST CLEANED.csv', index=False)`,
      },
      {
        id: 'final-model',
        name: 'Final Model.py',
        description:
          'Trains the final CatBoostClassifier using the best hyperparameters discovered by Optuna, evaluates accuracy/classification metrics, and exports FinalModel.cbm.',
        code: String.raw`import pandas as pd
from sklearn.metrics import accuracy_score, classification_report
from sklearn.model_selection import train_test_split
from catboost import CatBoostClassifier

df = pd.read_csv('Data Frame Cleaned.csv')
pd.set_option('display.max_rows', None)

df = df[['Survived', 'Pclass', 'Sex', 'Age', 'Fare', 'Embarked', 'Title', 'SibSp', 'NewTicket', 'Parch']]

x = df.drop(columns='Survived')
y = df['Survived']
catColumns = ['Pclass', 'Sex', 'Embarked', 'Title', 'NewTicket', 'SibSp', 'Parch']

xTrain, xTest, yTrain, yTest = train_test_split(x, y, test_size=0.2, random_state=42)

# Parameters obtained using Optuna (see Optuna.py)
model = CatBoostClassifier(
    iterations=234,
    depth=8,
    learning_rate=0.01276510161174044,
    l2_leaf_reg=6.426420823917269,
    colsample_bylevel=0.5404184013861993,
    random_strength=0.0006001048289888831,
    bootstrap_type='Bayesian',
)

model.fit(xTrain, yTrain, cat_features=catColumns)
predictions = model.predict(xTest)

accuracy = accuracy_score(yTest, predictions)
print(f"\nModel Accuracy: {accuracy:.4f}")
print("\nClassification Report:")
print(classification_report(yTest, predictions))

# Retrain on full dataset and save
model.fit(x, y, cat_features=catColumns)
model.save_model('FinalModel.cbm')`,
      },
      {
        id: 'final-prediction',
        name: 'FinalPrediction.py',
        description:
          'Loads FinalModel.cbm, runs inference on TEST CLEANED.csv, and generates the final Kaggle submission file (0.78229 public score).',
        code: String.raw`import pandas as pd
from catboost import CatBoostClassifier

df = pd.read_csv('TEST CLEANED.csv')
pd.set_option('display.max_rows', None)
print(df.isnull().sum())

x = df[['Pclass', 'Sex', 'Age', 'Fare', 'Embarked', 'Title', 'SibSp', 'NewTicket', 'Parch']]

model = CatBoostClassifier()
model.load_model('FinalModel.cbm')

df['Survived'] = model.predict(x)
df = df[['PassengerId', 'Survived']]

df.to_csv('ThirdSubmission.csv', index=False)
print(df)

# Our model got a score of 0.78229 on Kaggle!`,
      },
      {
        id: 'optuna',
        name: 'Optuna.py',
        description:
          'Automates hyperparameter search across 100 trials using 5-fold StratifiedKFold cross-validation, reaching 0.8417 mean CV accuracy.',
        code: String.raw`import pandas as pd
from sklearn.model_selection import StratifiedKFold, cross_val_score
from catboost import CatBoostClassifier
import optuna

df = pd.read_csv('Data Frame Cleaned.csv')
pd.set_option('display.max_rows', None)

df = df[['Survived', 'Pclass', 'Sex', 'Age', 'Fare', 'Embarked', 'Title', 'SibSp', 'NewTicket', 'Parch']]

x = df.drop(columns='Survived')
y = df['Survived']
catColumns = ['Pclass', 'Sex', 'Embarked', 'Title', 'NewTicket', 'SibSp', 'Parch']

def objective(trial):
    parameters = {
        'objective': 'Logloss',
        'eval_metric': 'Accuracy',
        'iterations': trial.suggest_int('iterations', 100, 1000),
        'depth': trial.suggest_int('depth', 3, 10),
        'learning_rate': trial.suggest_float('learning_rate', 0.01, 0.3, log=True),
        'l2_leaf_reg': trial.suggest_float('l2_leaf_reg', 1.0, 10.0, log=True),
        'colsample_bylevel': trial.suggest_float('colsample_bylevel', 0.1, 1.0),
        'random_strength': trial.suggest_float('random_strength', 1e-8, 10.0, log=True),
        'bootstrap_type': trial.suggest_categorical('bootstrap_type', ['Bayesian', 'Bernoulli', 'MVS']),
        'verbose': 0,
        'random_seed': 42,
    }

    model = CatBoostClassifier(**parameters)
    cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
    score = cross_val_score(
        model,
        x,
        y,
        cv=cv,
        scoring='accuracy',
        params={'cat_features': catColumns},
    ).mean()

    return score

study = optuna.create_study(direction='maximize', study_name='Titanic Optuna')
study.optimize(objective, n_trials=100)

print("\n==================================")
print("Optuna Study Results")
print(f"Number of finished trials: {len(study.trials)}")
best_trial = study.best_trial
print(f"  Value (Mean CV Accuracy): {best_trial.value:.4f}")
print("  Best hyperparameters:")
for key, value in best_trial.params.items():
    print(f"    {key}: {value}")

'''
Optuna Study Results
Number of finished trials: 100
Best trial:
Value (Mean CV Accuracy): 0.8417
Best hyperparameters:
iterations: 234
depth: 8
learning_rate: 0.01276510161174044
l2_leaf_reg: 6.426420823917269
colsample_bylevel: 0.5404184013861993
random_strength: 0.0006001048289888831
bootstrap_type: Bayesian
'''`,
      },
    ],
  },
];