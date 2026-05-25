import Hero from "@/sections/Hero/Hero";
import Categories from "@/sections/Categories/Categories";


export const metadata = {
  title: 'Home',
  isHeaderFixed: true,
}

export default function () {
  return (
    <>
      <Hero />
      <Categories />
    </>
  )
}
