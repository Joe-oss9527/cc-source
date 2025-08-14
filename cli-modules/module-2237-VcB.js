var VcB = E((NR8) => {
    var {
        Argument: WcB
    } = ug1(), {
        Command: jT0
    } = YcB(), {
        CommanderError: $R8,
        InvalidArgumentError: JcB
    } = vI1(), {
        Help: qR8
    } = MT0(), {
        Option: XcB
    } = RT0();
    NR8.program = new jT0;
    NR8.createCommand = (A) => new jT0(A);
    NR8.createOption = (A, B) => new XcB(A, B);
    NR8.createArgument = (A, B) => new WcB(A, B);
    NR8.Command = jT0;
    NR8.Option = XcB;
    NR8.Argument = WcB;
    NR8.Help = qR8;
    NR8.CommanderError = $R8;
    NR8.InvalidArgumentError = JcB;
    NR8.InvalidOptionArgumentError = JcB
});