var GB0 = E((EbA) => {
    Object.defineProperty(EbA, "__esModule", {
        value: !0
    });
    EbA.createInvalidObservableTypeError = void 0;

    function DdQ(A) {
        return new TypeError("You provided " + (A !== null && typeof A === "object" ? "an invalid object" : "'" + A + "'") + " where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.")
    }
    EbA.createInvalidObservableTypeError = DdQ
});