import { z } from "zod";

const UserSchema = z.object({
    id: z.number().int().positive(),
    username: z.string().min(3),
    email: z.email(),
    age: z.number().min(18),
    role: z.enum(["admin", "user"]),
    isActive: z.boolean().default(true),
    hobbies: z.array(z.string()).nonempty(),
});

type User = z.infer<typeof UserSchema>;

const fetchUser = (id: number): Promise<unknown> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id !== 1) {
                reject(new Error("User not found"));
                return;
            }

            resolve({
                id: 1,
                username: "tanmay",
                email: "tanmay@example.com",
                age: 26,
                role: "user",
                hobbies: ["coding", "gaming", "traveling"],
            });
        }, 2000);
    });
};

const getUser = async (id: number) => {
    try {
        const data = await fetchUser(id);
        const result = UserSchema.safeParse(data);

        if (!result.success) {
            console.log("Validation failed:", result.error.issues);
            return;
        }

        console.log("User:", result.data);
        return result.data as User;
    } catch (error) {
        console.error("Request failed:", error);
    }
};

getUser(1);
