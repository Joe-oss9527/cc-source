var JYB = E((YYB) => {
    Object.defineProperty(YYB, "__esModule", {
        value: !0
    });
    YYB.AwsCrc32 = void 0;
    var FYB = _z0(),
        vz0 = xz0(),
        IYB = fk1(),
        Mg6 = function() {
            function A() {
                this.crc32 = new IYB.Crc32
            }
            return A.prototype.update = function(B) {
                if (vz0.isEmptyData(B)) return;
                this.crc32.update(vz0.convertToBuffer(B))
            }, A.prototype.digest = function() {
                return FYB.__awaiter(this, void 0, void 0, function() {
                    return FYB.__generator(this, function(B) {
                        return [2, vz0.numToUint8(this.crc32.digest())]
                    })
                })
            }, A.prototype.reset = function() {
                this.crc32 = new IYB.Crc32
            }, A
        }();
    YYB.AwsCrc32 = Mg6
});