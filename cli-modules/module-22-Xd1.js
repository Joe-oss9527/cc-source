var Xd1 = E((P_0) => {
    Object.defineProperty(P_0, "__esModule", {
        value: !0
    });
    class T_0 extends Error {
        constructor(A, B = "warn") {
            super(A);
            this.message = A, this.name = new.target.prototype.constructor.name, Object.setPrototypeOf(this, new.target.prototype), this.logLevel = B
        }
    }
    P_0.SentryError = T_0
});