import { useEffect } from "react";
import {usePuterStore} from "../../lıb/puter";
import { useLocation, useNavigate } from "react-router";

export const meta = () => {
    return [
        {
            title: "Resumind | Auth",
        },
        {
            name: "description",
            content: "Log into your account",
        },
    ];
};

export const loader = () => null;

// 💥 ÇOK ÖNEMLİ: default export gerekli
export default function Auth() {
    const {isLoading,auth} = usePuterStore();
    const location = useLocation();
    const next = new URLSearchParams(location.search).get("next") || "/";
    const navigate = useNavigate();

    useEffect(() => {
        if (!isLoading && auth.isAuthenticated) {
            navigate(next);
        }
    }, [isLoading, auth.isAuthenticated, next]);



    return (
        <main className="bg-[url('/images/bg-auth.svg')] bg-cover min-h-screen flex items-center justify-center">
            <div className="gradient-border shadow-lg">
                <section  className='flex flex-col gap-8 bg-white rounded-2xl p-10'>
                    <div className="flex flex-col items-center gap-2 text-center">
                        <h1> Welcome</h1>
                        <h2>Log in to Continue your job</h2>
                    </div>
                    {isLoading ? (
                        <button className='auth-button animate-pulse'>
                            <p> Signing you in...</p>
                        </button>
                    ): (
                        <>
                            {auth.isAuthenticated ? (
                                <button className='auth-button' onClick={auth.signOut}>
                                    <p>Log Out</p>

                                </button>
                            ): <button className='auth-button' onClick={auth.signIn}>
                                <p>Log In</p>
                            </button>}
                        </>
                    )}
                </section>
            </div>
        </main>
    );
}
