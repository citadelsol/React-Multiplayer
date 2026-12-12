//used AI to help me write these functions, and modified them as needed: https://www.google.com/search?q=how+to+write+data+into+a+json+file+react+native&gs_lcrp=EgRlZGdlKgYIABBFGDkyBggAEEUYOTIICAEQ6QcY_FXSAQg3MDQ1ajBqN6gCALACAA&sourceid=chrome&ie=UTF-8&udm=50&fbs=ABfTbFVyMZGZf1hfvX9uKjN_-G8cxpBkeIeqYwoCbfNVc4vKE4f6ZJqUzPbNrAmWktdS6nEmzE_HP_vT3y_fecA6LnXE-rzpR3Awl0CpGDANRzryy_mXrjnQfguWUhYqDoVFguLRLiIkNnWkIM8KFuEGviM_pCzUeHBpZQiHj6Jnm5nsd5zroDfqYPliI15g_-ntTOxCw4OQ0TXoOYXIn15dnGIaeeHGHg&aep=10&ntc=1&sxsrf=APpeQnt6tI6wH56qPCCwpjHRKiCjlXsI0w%3A1791695961949&mstk=AUtExfCdiqbFjEqGu4mrgxbO8Ss0-pf7I3dygWBQQPQecS_KbW3cblLNNwUv8dJWOBZh7R4spp8KkkbDbJrXfrsHC5L66hrxzFgVv9Ms5gQ51XfSQny2fCuqan5O_xVJJixiqUtXBXUYmp8dsJhZT0cIw5sH30Nmm5Liy7U&aioh=3&csuir=1&mtid=BR3LaofXDe6U5OMPjM706AI
// + this chatgpt link to help me prevent array nesting: https://chatgpt.com/share/6acc056a-9670-83ea-855c-21bb0d4678b5
import { File, Paths } from "expo-file-system";

const jsonFile = new File(Paths.document, "users.json");

export type users = {
    username: string;
    password: string;
};

export const getJsonData = async (): Promise<users[]> => {

    if (!jsonFile.exists) {
        await jsonFile.create();
        return [];
    }

    const jsonString = await jsonFile.text();
    const parsedData = await jsonString ? JSON.parse(jsonString) : {};
    return Array.isArray(parsedData) ? parsedData : [];
}

export const appendJsonDataUser = async (user: users): Promise<users[]> => {

    const currentData = await getJsonData();

    const updatedData = [...currentData, user];

    await jsonFile.write(JSON.stringify(updatedData));

    return currentData;

}

