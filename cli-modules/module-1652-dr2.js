var dr2 = E((fm5, mr2) => {
    var Y8 = mr2.exports = RW0();
    Y8.build = "light";

    function uC6(A, B, Q) {
        if (typeof B === "function") Q = B, B = new Y8.Root;
        else if (!B) B = new Y8.Root;
        return B.load(A, Q)
    }
    Y8.load = uC6;

    function mC6(A, B) {
        if (!B) B = new Y8.Root;
        return B.loadSync(A)
    }
    Y8.loadSync = mC6;
    Y8.encoder = lJ0();
    Y8.decoder = _J0();
    Y8.verifier = bJ0();
    Y8.converter = gJ0();
    Y8.ReflectionObject = Wm();
    Y8.Namespace = Pt();
    Y8.Root = yP1();
    Y8.Enum = F$();
    Y8.Type = PP1();
    Y8.Field = Jx();
    Y8.OneOf = Rt();
    Y8.MapField = NP1();
    Y8.Service = MP1();
    Y8.Method = LP1();
    Y8.Message = RP1();
    Y8.wrappers = uJ0();
    Y8.types = Ym();
    Y8.util = qI();
    Y8.ReflectionObject._configure(Y8.Root);
    Y8.Namespace._configure(Y8.Type, Y8.Service, Y8.Enum);
    Y8.Root._configure(Y8.Type);
    Y8.Field._configure(Y8.Type)
});