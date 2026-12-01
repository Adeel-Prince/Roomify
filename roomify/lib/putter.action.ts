import putter from "@heyputer/puter.js";

export const signIn = async () => await putter.auth.signIn();
export const signOut = () => putter.auth.signOut();

export const getCurrentUser = async () =>{
    try {
        return await putter.auth.getUser();
    } catch (error) {
        return null;
    }
}