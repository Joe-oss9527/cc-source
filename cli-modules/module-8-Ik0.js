var Ik0 = E((Qg8, Fk0) => {
    var HtB = Gk0();
    Fk0.exports = (A = "") => {
        let B = A.match(HtB);
        if (!B) return null;
        let [Q, Z] = B[0].replace(/#! ?/, "").split(" "), D = Q.split("/").pop();
        if (D === "env") return Z;
        return Z ? `${D} ${Z}` : D
    }
});