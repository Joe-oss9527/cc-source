var Km2 = E((Xm2) => {
    Object.defineProperty(Xm2, "__esModule", {
        value: !0
    });
    Xm2.envDetector = void 0;
    var yD6 = JQ(),
        kD6 = wP(),
        Wm2 = b3();
    class Jm2 {
        _MAX_LENGTH = 255;
        _COMMA_SEPARATOR = ",";
        _LABEL_KEY_VALUE_SPLITTER = "=";
        _ERROR_MESSAGE_INVALID_CHARS = "should be a ASCII string with a length greater than 0 and not exceed " + this._MAX_LENGTH + " characters.";
        _ERROR_MESSAGE_INVALID_VALUE = "should be a ASCII string with a length not exceed " + this._MAX_LENGTH + " characters.";
        detect(A) {
            let B = {},
                Q = Wm2.getStringFromEnv("OTEL_RESOURCE_ATTRIBUTES"),
                Z = Wm2.getStringFromEnv("OTEL_SERVICE_NAME");
            if (Q) try {
                let D = this._parseResourceAttributes(Q);
                Object.assign(B, D)
            } catch (D) {
                yD6.diag.debug(`EnvDetector failed: ${D.message}`)
            }
            if (Z) B[kD6.SEMRESATTRS_SERVICE_NAME] = Z;
            return {
                attributes: B
            }
        }
        _parseResourceAttributes(A) {
            if (!A) return {};
            let B = {},
                Q = A.split(this._COMMA_SEPARATOR, -1);
            for (let Z of Q) {
                let D = Z.split(this._LABEL_KEY_VALUE_SPLITTER, -1);
                if (D.length !== 2) continue;
                let [G, F] = D;
                if (G = G.trim(), F = F.trim().split(/^"|"$/).join(""), !this._isValidAndNotEmpty(G)) throw new Error(`Attribute key ${this._ERROR_MESSAGE_INVALID_CHARS}`);
                if (!this._isValid(F)) throw new Error(`Attribute value ${this._ERROR_MESSAGE_INVALID_VALUE}`);
                B[G] = decodeURIComponent(F)
            }
            return B
        }
        _isValid(A) {
            return A.length <= this._MAX_LENGTH && this._isBaggageOctetString(A)
        }
        _isBaggageOctetString(A) {
            for (let B = 0; B < A.length; B++) {
                let Q = A.charCodeAt(B);
                if (Q < 33 || Q === 44 || Q === 59 || Q === 92 || Q > 126) return !1
            }
            return !0
        }
        _isValidAndNotEmpty(A) {
            return A.length > 0 && this._isValid(A)
        }
    }
    Xm2.envDetector = new Jm2
});