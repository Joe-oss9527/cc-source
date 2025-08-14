var A3B = E((Te5, e5B) => {
    var hy1 = e5B.exports = function A() {
        this._cache = {}
    };
    hy1.prototype.put = function A(B, Q) {
        this._cache[B] = Q
    };
    hy1.prototype.get = function A(B) {
        return this._cache[B]
    };
    hy1.prototype.del = function A(B) {
        delete this._cache[B]
    };
    hy1.prototype.clear = function A() {
        this._cache = {}
    }
});