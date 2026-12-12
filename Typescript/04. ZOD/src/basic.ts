import { z } from "zod";
import { fromZodError } from "zod-validation-error";

// ! basic

const hobbies = ["Programming", "Fitness", "Anime"] as const;

const UserSchema = z.object({
    // id: z.union([z.string(), z.number()]),
    username: z.string().min(3),
    age: z.number().gt(0),
    email: z.email(),
    // birthday: z.date(),
    birthday: z.coerce.date(),
    isProgrammer: z.boolean().default(false),
    // isProgrammer: z.boolean().optional(),
    data: z.null(),
    hobby: z.enum(hobbies),
    hobbies: z.array(z.string()).nonempty(),
    coords: z.tuple([z.number().gt(3), z.string()]).rest(z.number().int()),
});

console.log("UserSchema", UserSchema);

// const schema = UserSchema.extend({ name: z.string() });
// const schema = UserSchema.merge(z.object({ name: z.string() }));

// type UserType = z.infer<typeof UserSchema>;

const user = {
    // id: "5e5a6w6",
    // id: 456787,
    name: "John",
    username: "john",
    age: 25,
    email: "john.doe@example.com",
    birthday: new Date(),
    // data: null,
    // hobby: "Programming",
    hobbies: ["Programming", "Fitness", "Anime"],
    coords: [4, "hello", 5],
};

console.log("user", user);
// console.log("parse", UserSchema.parse(user));
// console.log("passthrough", UserSchema.passthrough().parse(user));
// console.log("strict", UserSchema.strict().parse(user));
console.log("safeParse", UserSchema.safeParse(user));
console.log(UserSchema.shape.age);
console.log("partial", UserSchema.partial().parse(user));
console.log("pick", UserSchema.pick({ username: true }).safeParse(user));
console.log("omit", UserSchema.omit({ age: true }).safeParse(user));

// ! record

const users = {
    user1: {
        username: "tanmay",
        age: 26,
        birthday: "2000-05-15T00:00:00.000Z",
        isProgrammer: true,
        data: null,
        hobbies: ["coding", "gaming", "traveling"],
        coords: [19.5, "Mumbai", 10, 20, 30],
    },
    user2: {
        username: "rahul",
        age: 28,
        birthday: "1998-08-21T00:00:00.000Z",
        isProgrammer: false,
        data: null,
        hobbies: ["reading", "cricket", "photography"],
        coords: [18.5, "Pune", 40, 50],
    },
    user3: {
        username: "priya",
        age: 24,
        birthday: "2002-03-12T00:00:00.000Z",
        data: null,
        hobbies: ["music", "painting"],
        coords: [12.5, "Bangalore"],
    },
};

console.log("users", users);

const UserRecord = z.record(z.string(), UserSchema);

console.log("record", UserRecord.safeParse(users));

// ! map

const UserMap = z.map(z.string(), UserSchema);

const map = new Map([["user1", users.user1]]);

console.log("map", UserMap.safeParse(map));

// ! promise

const PromiseSchema = z.promise(z.string());

const promise = Promise.resolve("Hello World");
const result = await PromiseSchema.parseAsync(promise);

console.log(result);

const promise2 = Promise.resolve(123);
const result2 = await PromiseSchema.safeParseAsync(promise2);

console.log(result2.success);

const PromiseSchema2 = z.promise(UserSchema);

const getUser = Promise.resolve({
    username: "tanmay",
    age: 26,
    email: "tanmay@example.com",
    birthday: "2000-05-15T00:00:00.000Z",
    isProgrammer: true,
    data: null,
    hobby: "Anime",
    hobbies: ["coding", "gaming", "traveling"],
    coords: [19.5, "Mumbai", 10, 20, 30],
});
const user2 = await PromiseSchema2.parseAsync(getUser);

console.log(user2);

// : Note: z.promise() is deprecated in Zod 4. The official documentation recommends awaiting the Promise before validating its value

// // Instead of writing:

// const PromiseSchema = z.promise(z.string());
// const result = await PromiseSchema.parseAsync(promise);

// // You should write:

// const StringSchema = z.string();
// const promise = Promise.resolve("Hello World");
// const result = StringSchema.parse(await promise);
// console.log(result);

// ! custom

const brandEmailSchema = z.email().refine((val) => val.endsWith("@example.com"), { message: "Email must end with @example.com" });

console.log("brandEmailSchema", brandEmailSchema.safeParse(user.email));
console.log("brandEmailSchema", brandEmailSchema.safeParse("test@test.com"));

// ! error

const UserSchema2 = z.object({
    username: z.string().min(3, "min length must be of 3"),
    age: z.number().gt(18, "age should be greater than 18"),
});

const data = UserSchema2.safeParse({
    username: "john_deo",
    age: 15,
});

if (!data.success) {
    console.log(fromZodError(data.error));
}
