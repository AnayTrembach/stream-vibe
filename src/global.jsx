import '@/styles';
import { Head } from "minista";
import  Header from '@/layouts/Header/Header';
import  Content from '@/layouts/Content/Content';
import  Footer from '@/layouts/Footer/Footer';


export default function (props) {
  const {
    children,
    title,
    url,
  } = props
  return (
    <>
      <Head htmlAttributes={{ lang: "en" }}>
        <title>Stream Vibe | {title}</title>
        <script src="/src/main.js" type="module" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </Head>
      <Header url={url} />
      <Content>
        {children}
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Deserunt maxime quia non qui rem tempore mollitia iure quis inventore? Nihil, quidem. Minus facilis perspiciatis esse recusandae ex. Assumenda voluptatibus quibusdam quo quos velit minus illum consequatur repellat nostrum corporis tempore, dolor ipsum veritatis, ea natus! Dolor tenetur deleniti, fugit qui molestias aut ea suscipit quae magni dignissimos maxime facilis error natus consectetur voluptate doloribus cupiditate fugiat. Ea doloribus in placeat non ad voluptatem necessitatibus adipisci! Dolor esse et amet quas odit alias cupiditate quos facere tenetur molestias earum ipsam ut, explicabo fugit, nobis reiciendis necessitatibus a quisquam iusto. Illo unde quos architecto nisi doloribus reprehenderit praesentium modi vero iusto iure 
      </Content>
      <Footer />
    </>
  )
}
