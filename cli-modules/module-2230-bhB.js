var bhB = E((mj3, vhB) => {
    vhB.exports = j4();
    Fb();
    DhB();
    o$();
    Gh1();
    eF1();
    qhB();
    d01();
    RhB();
    ThB();
    ShB();
    cR0();
    zh1();
    vd();
    bR0();
    iR0();
    khB();
    aR0();
    hR0();
    PR0();
    Lh1();
    KU();
    yR0();
    xhB();
    AO0();
    j8()
});
var MdB = {};
vj(MdB, {
    generateTempFilePath: () => LdB
});
import {
    join as MM8
} from "path";
import {
    tmpdir as RM8
} from "os";
import {
    randomUUID as OM8
} from "crypto";

function LdB(A = "claude-prompt", B = ".md") {
    let Q = OM8();
    return MM8(RM8(), `${A}-${Q}${B}`)
}
var UT0 = () => {};