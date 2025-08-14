var om2 = E((sm2) => {
    Object.defineProperty(sm2, "__esModule", {
        value: !0
    });
    sm2.processDetector = void 0;
    var QG6 = JQ(),
        qP = wP(),
        ZG6 = W1("os");
    class am2 {
        detect(A) {
            let B = {
                [qP.SEMRESATTRS_PROCESS_PID]: process.pid,
                [qP.SEMRESATTRS_PROCESS_EXECUTABLE_NAME]: process.title,
                [qP.SEMRESATTRS_PROCESS_EXECUTABLE_PATH]: process.execPath,
                [qP.SEMRESATTRS_PROCESS_COMMAND_ARGS]: [process.argv[0], ...process.execArgv, ...process.argv.slice(1)],
                [qP.SEMRESATTRS_PROCESS_RUNTIME_VERSION]: process.versions.node,
                [qP.SEMRESATTRS_PROCESS_RUNTIME_NAME]: "nodejs",
                [qP.SEMRESATTRS_PROCESS_RUNTIME_DESCRIPTION]: "Node.js"
            };
            if (process.argv.length > 1) B[qP.SEMRESATTRS_PROCESS_COMMAND] = process.argv[1];
            try {
                let Q = ZG6.userInfo();
                B[qP.SEMRESATTRS_PROCESS_OWNER] = Q.username
            } catch (Q) {
                QG6.diag.debug(`error obtaining process owner: ${Q}`)
            }
            return {
                attributes: B
            }
        }
    }
    sm2.processDetector = new am2
});