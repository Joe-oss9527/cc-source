var sx1 = E((dqB) => {
    Object.defineProperty(dqB, "__esModule", {
        value: !0
    });
    dqB.PluggableAuthClient = dqB.ExecutableError = void 0;
    var T98 = Jv(),
        P98 = W$0(),
        S98 = fqB();
    class V$0 extends Error {
        constructor(A, B) {
            super(`The executable failed with exit code: ${B} and error message: ${A}.`);
            this.code = B, Object.setPrototypeOf(this, new.target.prototype)
        }
    }
    dqB.ExecutableError = V$0;
    var j98 = 30000,
        hqB = 5000,
        gqB = 120000,
        y98 = "GOOGLE_EXTERNAL_ACCOUNT_ALLOW_EXECUTABLES",
        uqB = 1;
    class mqB extends T98.BaseExternalAccountClient {
        constructor(A, B) {
            super(A, B);
            if (!A.credential_source.executable) throw new Error('No valid Pluggable Auth "credential_source" provided.');
            if (this.command = A.credential_source.executable.command, !this.command) throw new Error('No valid Pluggable Auth "credential_source" provided.');
            if (A.credential_source.executable.timeout_millis === void 0) this.timeoutMillis = j98;
            else if (this.timeoutMillis = A.credential_source.executable.timeout_millis, this.timeoutMillis < hqB || this.timeoutMillis > gqB) throw new Error(`Timeout must be between ${hqB} and ${gqB} milliseconds.`);
            this.outputFile = A.credential_source.executable.output_file, this.handler = new S98.PluggableAuthHandler({
                command: this.command,
                timeoutMillis: this.timeoutMillis,
                outputFile: this.outputFile
            }), this.credentialSourceType = "executable"
        }
        async retrieveSubjectToken() {
            if (process.env[y98] !== "1") throw new Error("Pluggable Auth executables need to be explicitly allowed to run by setting the GOOGLE_EXTERNAL_ACCOUNT_ALLOW_EXECUTABLES environment Variable to 1.");
            let A = void 0;
            if (this.outputFile) A = await this.handler.retrieveCachedResponse();
            if (!A) {
                let B = new Map;
                if (B.set("GOOGLE_EXTERNAL_ACCOUNT_AUDIENCE", this.audience), B.set("GOOGLE_EXTERNAL_ACCOUNT_TOKEN_TYPE", this.subjectTokenType), B.set("GOOGLE_EXTERNAL_ACCOUNT_INTERACTIVE", "0"), this.outputFile) B.set("GOOGLE_EXTERNAL_ACCOUNT_OUTPUT_FILE", this.outputFile);
                let Q = this.getServiceAccountEmail();
                if (Q) B.set("GOOGLE_EXTERNAL_ACCOUNT_IMPERSONATED_EMAIL", Q);
                A = await this.handler.retrieveResponseFromExecutable(B)
            }
            if (A.version > uqB) throw new Error(`Version of executable is not currently supported, maximum supported version is ${uqB}.`);
            if (!A.success) throw new V$0(A.errorMessage, A.errorCode);
            if (this.outputFile) {
                if (!A.expirationTime) throw new P98.InvalidExpirationTimeFieldError("The executable response must contain the `expiration_time` field for successful responses when an output_file has been specified in the configuration.")
            }
            if (A.isExpired()) throw new Error("Executable response is expired.");
            return A.subjectToken
        }
    }
    dqB.PluggableAuthClient = mqB
});