var cVB = E((mVB) => {
    Object.defineProperty(mVB, "__esModule", {
        value: !0
    });
    mVB.AwsCrc32 = void 0;
    var gVB = $E0(),
        ME0 = LE0(),
        uVB = q_1(),
        Cp6 = function() {
            function A() {
                this.crc32 = new uVB.Crc32
            }
            return A.prototype.update = function(B) {
                if (ME0.isEmptyData(B)) return;
                this.crc32.update(ME0.convertToBuffer(B))
            }, A.prototype.digest = function() {
                return gVB.__awaiter(this, void 0, void 0, function() {
                    return gVB.__generator(this, function(B) {
                        return [2, ME0.numToUint8(this.crc32.digest())]
                    })
                })
            }, A.prototype.reset = function() {
                this.crc32 = new uVB.Crc32
            }, A
        }();
    mVB.AwsCrc32 = Cp6
});