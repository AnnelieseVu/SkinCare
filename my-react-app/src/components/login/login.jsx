function Login() {
    return (
        <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8 bg-[var(--bg)]">

            <div className="sm:mx-auto sm:w-full sm:max-w-sm">
                <img
                    src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
                    alt="logo"
                    className="mx-auto h-10 w-auto"
                />

                <h2 className="mt-10 text-center text-2xl font-bold tracking-tight text-black">
                    SKINCARE LAB
                </h2>
            </div>

            <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
                <form className="space-y-6">

                    <div>
                        <label className="block text-sm font-medium text-black text-left">
                            Username
                        </label>

                        <input
                            type="email"
                            className="mt-2 block w-full rounded-md bg-black/5 px-3 py-1.5 text-black placeholder:text-gray-500 focus:outline-indigo-500"
                        />
                    </div>

                    <div>
                        <div className="flex items-center justify-between">
                            <label className="block text-sm font-medium text-black text-left">
                                Password
                            </label>

                            <a href="#" className="text-sm font-semibold text-indigo-400 hover:text-indigo-300">
                                Forgot password?
                            </a>
                        </div>

                        <input
                            type="password"
                            className="mt-2 block w-full rounded-md bg-black/5 px-3 py-1.5 text-black placeholder:text-gray-500 focus:outline-indigo-500"
                        />
                    </div>

                    <button
                        type="button"
                        className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm font-semibold text-black hover:bg-indigo-400"
                    >
                        Sign in
                    </button>

                </form>

                <p className="mt-10 text-center text-sm text-gray-400">
                    Not a member?{" "}
                    <a href="#" className="font-semibold text-indigo-400 hover:text-indigo-300">
                        Sign up now!
                    </a>
                </p>
            </div>
        </div>
    );
}

export default Login;