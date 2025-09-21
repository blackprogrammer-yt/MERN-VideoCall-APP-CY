# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

<!-- Install Tailwind Css 3.14 -->

npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p

tailwind .config
content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

index.css

@tailwind base;
@tailwind components;
@tailwind utilities;

[Current Video Url](https://youtu.be/ZuwigEmwsTM?t=7525) 2:05

## Use od React Query

const queryClient = useQueryClient()

const {mutate,isPending,error} = useMutation({
mutationFn: async()=>{
const response = await axiosInstance.post("/auth/signup", signupData)
return response.data
},
onSuccess:()=> queryClient.invalidateQueries({queryKey:["authUser"]})
})

const handleSignup = (e)=>{
e.preventDefault()
mutate()
}
