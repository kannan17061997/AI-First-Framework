# Practice Test Login Test Plan

## Application Overview

Comprehensive login test plan for https://practicetestautomation.com/practice-test-login/. Each scenario assumes a fresh page load. The suite covers the documented positive and negative flows plus validation, navigation, and session behavior found on the page.

## Test Scenarios

### 1. Practice Test Login

**Seed:** `tests/seed.spec.ts`

#### 1.1. Successful login with valid credentials

**File:** `tests/login.spec.ts`

**Steps:**
  1. Navigate to https://practicetestautomation.com/practice-test-login/
    - expect: The login page loads successfully.
    - expect: The Username and Password fields and Submit button are visible.
  2. Enter `student` in Username and `Password123` in Password.
    - expect: Both fields contain the entered values.
  3. Click Submit.
    - expect: The browser navigates to a URL containing `/logged-in-successfully/`.
    - expect: The success page shows text containing `Congratulations` or `successfully logged in`.
    - expect: A visible `Log out` button is present.

#### 1.2. Logout after successful login

**File:** `tests/login.spec.ts`

**Steps:**
  1. Log in with username `student` and password `Password123`.
    - expect: The successful login page is displayed.
  2. Click the `Log out` button.
    - expect: The browser returns to the login page.
    - expect: The Username and Password fields and Submit button are visible.
  3. Reload or return to the login page again.
    - expect: The login form is shown and previous credentials are not automatically authenticated.

#### 1.3. Negative username test

**File:** `tests/login.spec.ts`

**Steps:**
  1. Enter `incorrectUser` in Username and `Password123` in Password.
    - expect: The fields contain the entered values.
  2. Click Submit.
    - expect: The page remains on the login page.
    - expect: An error message is visible.
    - expect: The error text is exactly `Your username is invalid!`.

#### 1.4. Negative password test

**File:** `tests/login.spec.ts`

**Steps:**
  1. Enter `student` in Username and `incorrectPassword` in Password.
    - expect: The fields contain the entered values.
  2. Click Submit.
    - expect: The page remains on the login page.
    - expect: An error message is visible.
    - expect: The error text is exactly `Your password is invalid!`.

#### 1.5. Both credentials invalid

**File:** `tests/login.spec.ts`

**Steps:**
  1. Enter `incorrectUser` in Username and `incorrectPassword` in Password.
    - expect: The fields contain the entered values.
  2. Click Submit.
    - expect: The page remains on the login page.
    - expect: An error message is visible.
    - expect: The username error `Your username is invalid!` is displayed first because username validation takes precedence.

#### 1.6. Empty username and valid password

**File:** `tests/login.spec.ts`

**Steps:**
  1. Leave Username empty and enter `Password123` in Password.
    - expect: Username is empty and Password contains `Password123`.
  2. Click Submit.
    - expect: An error message is displayed.
    - expect: The error text is `Your username is invalid!`.

#### 1.7. Valid username and empty password

**File:** `tests/login.spec.ts`

**Steps:**
  1. Enter `student` in Username and leave Password empty.
    - expect: Username contains `student` and Password is empty.
  2. Click Submit.
    - expect: An error message is displayed.
    - expect: The error text is `Your password is invalid!`.

#### 1.8. Both fields empty

**File:** `tests/login.spec.ts`

**Steps:**
  1. Leave both Username and Password empty.
    - expect: Both fields are empty.
  2. Click Submit.
    - expect: The page remains on the login page.
    - expect: An error message is displayed.
    - expect: The username error `Your username is invalid!` is displayed.

#### 1.9. Username is case-sensitive

**File:** `tests/login.spec.ts`

**Steps:**
  1. Enter `Student` in Username and `Password123` in Password.
    - expect: The fields contain the entered values.
  2. Click Submit.
    - expect: The page remains on the login page.
    - expect: The error text is `Your username is invalid!`.

#### 1.10. Password is case-sensitive

**File:** `tests/login.spec.ts`

**Steps:**
  1. Enter `student` in Username and `password123` in Password.
    - expect: The fields contain the entered values.
  2. Click Submit.
    - expect: The page remains on the login page.
    - expect: The error text is `Your password is invalid!`.

#### 1.11. Whitespace-only username

**File:** `tests/login.spec.ts`

**Steps:**
  1. Enter spaces in Username and `Password123` in Password.
    - expect: The Username field contains the entered whitespace.
  2. Click Submit.
    - expect: The page remains on the login page.
    - expect: The error text is `Your username is invalid!`.
