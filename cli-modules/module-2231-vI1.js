var vI1 = E((iM8) => {
    class LT0 extends Error {
        constructor(A, B, Q) {
            super(Q);
            Error.captureStackTrace(this, this.constructor), this.name = this.constructor.name, this.code = B, this.exitCode = A, this.nestedError = void 0
        }
    }
    class edB extends LT0 {
        constructor(A) {
            super(1, "commander.invalidArgument", A);
            Error.captureStackTrace(this, this.constructor), this.name = this.constructor.name
        }
    }
    iM8.CommanderError = LT0;
    iM8.InvalidArgumentError = edB
});