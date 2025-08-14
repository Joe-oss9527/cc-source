var Pw0 = E((UB8) => {
    var _$B = N$B(),
        mx1 = k$B(),
        EB8 = ["HS256", "HS384", "HS512", "RS256", "RS384", "RS512", "PS256", "PS384", "PS512", "ES256", "ES384", "ES512"];
    UB8.ALGORITHMS = EB8;
    UB8.sign = _$B.sign;
    UB8.verify = mx1.verify;
    UB8.decode = mx1.decode;
    UB8.isValid = mx1.isValid;
    UB8.createSign = function A(B) {
        return new _$B(B)
    };
    UB8.createVerify = function A(B) {
        return new mx1(B)
    }
});