var W$0 = E((_qB) => {
    Object.defineProperty(_qB, "__esModule", {
        value: !0
    });
    _qB.InvalidSubjectTokenError = _qB.InvalidMessageFieldError = _qB.InvalidCodeFieldError = _qB.InvalidTokenTypeFieldError = _qB.InvalidExpirationTimeFieldError = _qB.InvalidSuccessFieldError = _qB.InvalidVersionFieldError = _qB.ExecutableResponseError = _qB.ExecutableResponse = void 0;
    var nx1 = "urn:ietf:params:oauth:token-type:saml2",
        Q$0 = "urn:ietf:params:oauth:token-type:id_token",
        Z$0 = "urn:ietf:params:oauth:token-type:jwt";
    class yqB {
        constructor(A) {
            if (!A.version) throw new D$0("Executable response must contain a 'version' field.");
            if (A.success === void 0) throw new G$0("Executable response must contain a 'success' field.");
            if (this.version = A.version, this.success = A.success, this.success) {
                if (this.expirationTime = A.expiration_time, this.tokenType = A.token_type, this.tokenType !== nx1 && this.tokenType !== Q$0 && this.tokenType !== Z$0) throw new F$0(`Executable response must contain a 'token_type' field when successful and it must be one of ${Q$0}, ${Z$0}, or ${nx1}.`);
                if (this.tokenType === nx1) {
                    if (!A.saml_response) throw new ax1(`Executable response must contain a 'saml_response' field when token_type=${nx1}.`);
                    this.subjectToken = A.saml_response
                } else {
                    if (!A.id_token) throw new ax1(`Executable response must contain a 'id_token' field when token_type=${Q$0} or ${Z$0}.`);
                    this.subjectToken = A.id_token
                }
            } else {
                if (!A.code) throw new I$0("Executable response must contain a 'code' field when unsuccessful.");
                if (!A.message) throw new Y$0("Executable response must contain a 'message' field when unsuccessful.");
                this.errorCode = A.code, this.errorMessage = A.message
            }
        }
        isValid() {
            return !this.isExpired() && this.success
        }
        isExpired() {
            return this.expirationTime !== void 0 && this.expirationTime < Math.round(Date.now() / 1000)
        }
    }
    _qB.ExecutableResponse = yqB;
    class XS extends Error {
        constructor(A) {
            super(A);
            Object.setPrototypeOf(this, new.target.prototype)
        }
    }
    _qB.ExecutableResponseError = XS;
    class D$0 extends XS {}
    _qB.InvalidVersionFieldError = D$0;
    class G$0 extends XS {}
    _qB.InvalidSuccessFieldError = G$0;
    class kqB extends XS {}
    _qB.InvalidExpirationTimeFieldError = kqB;
    class F$0 extends XS {}
    _qB.InvalidTokenTypeFieldError = F$0;
    class I$0 extends XS {}
    _qB.InvalidCodeFieldError = I$0;
    class Y$0 extends XS {}
    _qB.InvalidMessageFieldError = Y$0;
    class ax1 extends XS {}
    _qB.InvalidSubjectTokenError = ax1
});