import { useState } from "react";
import { getLoggedInUser } from "../lib/auth";
import { getSavedIds, toggleSavedId } from "../lib/saved";

export default function useSavedIds() {
    const uid = getLoggedInUser()?.uid;
    const [savedIds, setSavedIds] = useState(() => getSavedIds(uid));

    const toggleSaved = (id) => {
        setSavedIds(toggleSavedId(uid, id));
    };

    return { savedIds, toggleSaved };
}
