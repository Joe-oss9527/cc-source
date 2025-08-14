var M2B = E((Rp5, L2B) => {
    var zL6 = $2B();

    function q2B() {}

    function N2B() {}
    N2B.resetWarningCache = q2B;
    L2B.exports = function() {
        function A(Z, D, G, F, I, Y) {
            if (Y === zL6) return;
            var W = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
            throw W.name = "Invariant Violation", W
        }
        A.isRequired = A;

        function B() {
            return A
        }
        var Q = {
            array: A,
            bigint: A,
            bool: A,
            func: A,
            number: A,
            object: A,
            string: A,
            symbol: A,
            any: A,
            arrayOf: B,
            element: A,
            elementType: A,
            instanceOf: B,
            node: A,
            objectOf: B,
            oneOf: B,
            oneOfType: B,
            shape: B,
            exact: B,
            checkPropTypes: N2B,
            resetWarningCache: q2B
        };
        return Q.PropTypes = Q, Q
    }
});