var YUB = E(($93, IUB) => {
    var mM = (A) => A !== null && typeof A === "object" && typeof A.pipe === "function";
    mM.writable = (A) => mM(A) && A.writable !== !1 && typeof A._write === "function" && typeof A._writableState === "object";
    mM.readable = (A) => mM(A) && A.readable !== !1 && typeof A._read === "function" && typeof A._readableState === "object";
    mM.duplex = (A) => mM.writable(A) && mM.readable(A);
    mM.transform = (A) => mM.duplex(A) && typeof A._transform === "function";
    IUB.exports = mM
});