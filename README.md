# Github User Acitivity CLI

  ## Table of Content
  - [Installation](#Installation)
  - [Contributing](#Contributing)
  - [License](#License)
  - [Project Details](#ProjectDetails)

## Installation
1. Make sure you have Node.js installed. (To download Node.js: [Node.js Official Site](https://nodejs.org))
2. Git (VCS) operations
    ```
    git clone https://github.com/faikmermer/Expense-Tracker.git

4. Install the dependencies - Devdependencies and ts.config:
   ```bash
   npm init -y
   npm install typescript ts-node @types-node --save--dev
   npx tsc --init
   ```
5. Compilier and Run
   * Debugger
   ```
   npx tsc
   node --inspect-brk dist/controllers/index.ts list
   ```
   * Run without Debug
   ```
   # U should configure the bin setting in the package.json file.
   { bin : expense-tracker}
   npm link
   npx tsc
   github-activity <username>
   Output:
 
   $ expense-tracker add --description "Lunch" --amount 20
*Expense added successfully (ID: 1)

    $ expense-tracker add --description "Dinner" --amount 10
*Expense added successfully (ID: 2)

    $ expense-tracker list
*ID  Date       Description  Amount
*1   2024-08-06  Lunch        $20
*2   2024-08-06  Dinner       $10

    $ expense-tracker summary
*Total expenses: $30

    $ expense-tracker delete --id 2
*Expense deleted successfully

    $ expense-tracker summary
*Total expenses: $20

    $ expense-tracker summary --month 8
*Total expenses for August: $20

   ```


## Contributing
Contributions are welcome! To contribute to the project, follow these steps:

1.  Fork the Project
3.  Create your Feature Branch (`git checkout -b feature-name`)
4.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
5.  Push to the Branch (`git push origin feature-name`)
6.  Open a Pull Request

## License
Distributed under the Unlicense License.

## Project Details
(https://roadmap.sh/projects/expense-tracker)
