import { useState } from "react";

const TestError = () => {
    const [throwError, setThrowError] = useState(false);

    if (throwError) {
        throw new Error("This is a test error!");
    }

    return (
        <div>
            <p>No error yet. Click the button to throw an error.</p>
            <button
                onClick={() => setThrowError(true)}
                className="mt-2 px-3 py-1 bg-blue-500 text-white rounded"
            >
                Throw Error
            </button>
        </div>
    );
};

export default TestError;
