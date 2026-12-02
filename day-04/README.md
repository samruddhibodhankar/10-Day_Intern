# Day 4: Facility Hygiene Risk Prediction Using Machine Learning

## 1. Project Overview

This project uses Machine Learning classification algorithms to predict facility hygiene risk based on hygiene-related features.

The project covers data cleaning, Exploratory Data Analysis (EDA), feature preprocessing, model training, evaluation, and prediction.

**Objective:** Classify facilities into two categories:
- Low Risk
- High Risk

## 2. Technologies Used

- Python
- Jupyter Notebook
- Pandas
- NumPy
- Matplotlib
- Scikit-learn
- Joblib
- VS Code

## 3. Dataset Description

The dataset contains 1,000 records and 15 columns before selecting the features required for model training.

### Input Features

| Feature | Description |
|---|---|
| `cleanliness_score` | Facility cleanliness score |
| `odor_score` | Odor score |
| `waste_level` | Categorical waste-level indicator |
| `complaints` | Number of complaints |
| `footfall` | Number of people visiting the facility |
| `hours_since_cleaning` | Hours elapsed since the last cleaning |

**Target variable:** `hygiene_risk`

The target contains two classes: `Low Risk` and `High Risk`.

## 4. Project Structure

```text
day-04/
├── dataset/
│   ├── facility_hygiene_risk.csv
│   └── facility_hygiene_risk_cleaned.csv
├── preprocessing/
│   └── data_preprocessing.ipynb
├── models/
│   ├── model_training.ipynb
│   ├── logistic_regression.joblib
│   └── random_forest.joblib
├── evaluation/
│   ├── model_evaluation.ipynb
│   ├── test_data.csv
│   └── model_comparison.csv
├── predictions/
│   ├── prediction.ipynb
│   └── test_predictions.csv
└── README.md
```

## 5. Data Preprocessing and EDA

The following steps were performed:

- Loaded and inspected the dataset.
- Checked for missing values and invalid score values.
- Cleaned the data and handled missing values.
- Explored the distribution of hygiene-risk classes.
- Created visualizations to compare hygiene-related features across risk classes.
- Selected six relevant features for model training.
- Split the data into 80% training data and 20% testing data.

Numerical features were imputed and standardized. The categorical feature `waste_level` was imputed and converted into numerical form using one-hot encoding.

## 6. Machine Learning Algorithms

Two classification algorithms were trained and compared.

### Logistic Regression

Used as a baseline classification algorithm to predict the two hygiene-risk categories.

### Random Forest Classifier

Used to capture more complex relationships between input features by combining multiple decision trees.

## 7. Model Evaluation

Both models were evaluated using the same 200 test records.

| Metric | Logistic Regression | Random Forest |
|---|---:|---:|
| Accuracy | 85.00% | 80.00% |
| Precision (High Risk) | 83.00% | 76.92% |
| Recall (High Risk) | 86.46% | 83.33% |
| F1-Score (High Risk) | 84.69% | 80.00% |

Logistic Regression performed better across all four metrics on this test split. Therefore, it was selected as the preferred model for the final prediction workflow.

The evaluation notebook also includes confusion matrices and classification reports for both models.

## 8. How to Run the Project

### Prerequisites

Install the following:
- Python 3.11 or a compatible Python version
- Visual Studio Code
- Jupyter Notebook support in VS Code

### Step 1: Open the Project

Open the `day-04` folder in VS Code.

Open a terminal in that folder.

### Step 2: Install Dependencies

If you already have a working Python environment with the required libraries, you can skip this step.

Otherwise, install the required packages:

```bash
python -m pip install pandas numpy matplotlib scikit-learn joblib jupyter
```

### Step 3: Run Data Preprocessing

1. Open `preprocessing/data_preprocessing.ipynb`.
2. Select your Python kernel.
3. Run the notebook cells from top to bottom.
4. Confirm that the cleaned dataset is saved as `dataset/facility_hygiene_risk_cleaned.csv`.

### Step 4: Train the Models

1. Open `models/model_training.ipynb`.
2. Select the same Python environment.
3. Run the cells in order.
4. Confirm that both trained model files are saved:
   - `models/logistic_regression.joblib`
   - `models/random_forest.joblib`
5. Confirm that `evaluation/test_data.csv` is created.

### Step 5: Evaluate the Models

1. Open `evaluation/model_evaluation.ipynb`.
2. Run the cells in order.
3. Review the performance metrics, confusion matrices, and classification reports.
4. Confirm that `evaluation/model_comparison.csv` is created.

### Step 6: Generate Predictions

1. Open `predictions/prediction.ipynb`.
2. Run the cells in order.
3. The notebook loads both trained models and generates predictions for the saved test dataset.
4. Confirm that `predictions/test_predictions.csv` is created.

**Important:** Run the preprocessing and training notebooks before evaluation and prediction. The evaluation and prediction notebooks depend on the saved model files and test data.

## 9. Output Files

| File | Purpose |
|---|---|
| `facility_hygiene_risk_cleaned.csv` | Cleaned dataset |
| `logistic_regression.joblib` | Trained Logistic Regression pipeline |
| `random_forest.joblib` | Trained Random Forest pipeline |
| `test_data.csv` | Held-out test records and actual labels |
| `model_comparison.csv` | Evaluation metrics for both models |
| `test_predictions.csv` | Actual labels and predictions from both models |

## 10. Conclusion

This project demonstrates a complete basic Machine Learning workflow, including data preprocessing, EDA, feature encoding, model training, model evaluation, and prediction.

Logistic Regression achieved 85% accuracy and an 84.69% F1-score for the High Risk class on the held-out test dataset. It performed better than Random Forest on the evaluated metrics.

These results apply to the current dataset and test split; performance on new real-world facilities may differ.

## 11. Future Improvements

- Validate the model using additional real-world facility data.
- Apply cross-validation and hyperparameter tuning.
- Investigate false-negative High Risk predictions.
- Explore additional relevant features to improve risk prediction.
- Monitor model performance as new facility data becomes available.