var yL2 = E((mR5, jL2) => {
    var uR5 = zO1(),
        {
            Duplex: Pa4
        } = W1("stream");

    function PL2(A) {
        A.emit("close")
    }

    function Sa4() {
        if (!this.destroyed && this._writableState.finished) this.destroy()
    }

    function SL2(A) {
        if (this.removeListener("error", SL2), this.destroy(), this.listenerCount("error") === 0) this.emit("error", A)
    }

    function ja4(A, B) {
        let Q = !0,
            Z = new Pa4({
                ...B,
                autoDestroy: !1,
                emitClose: !1,
                objectMode: !1,
                writableObjectMode: !1
            });
        return A.on("message", function D(G, F) {
            let I = !F && Z._readableState.objectMode ? G.toString() : G;
            if (!Z.push(I)) A.pause()
        }), A.once("error", function D(G) {
            if (Z.destroyed) return;
            Q = !1, Z.destroy(G)
        }), A.once("close", function D() {
            if (Z.destroyed) return;
            Z.push(null)
        }), Z._destroy = function(D, G) {
            if (A.readyState === A.CLOSED) {
                G(D), process.nextTick(PL2, Z);
                return
            }
            let F = !1;
            if (A.once("error", function I(Y) {
                    F = !0, G(Y)
                }), A.once("close", function I() {
                    if (!F) G(D);
                    process.nextTick(PL2, Z)
                }), Q) A.terminate()
        }, Z._final = function(D) {
            if (A.readyState === A.CONNECTING) {
                A.once("open", function G() {
                    Z._final(D)
                });
                return
            }
            if (A._socket === null) return;
            if (A._socket._writableState.finished) {
                if (D(), Z._readableState.endEmitted) Z.destroy()
            } else A._socket.once("finish", function G() {
                D()
            }), A.close()
        }, Z._read = function() {
            if (A.isPaused) A.resume()
        }, Z._write = function(D, G, F) {
            if (A.readyState === A.CONNECTING) {
                A.once("open", function I() {
                    Z._write(D, G, F)
                });
                return
            }
            A.send(D, F)
        }, Z.on("end", Sa4), Z.on("error", SL2), Z
    }
    jL2.exports = ja4
});