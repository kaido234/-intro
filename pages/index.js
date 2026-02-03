import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';

export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        
        <p>[When you think about a "perfect" website, are you more drawn to how it looks (UI/UX, animations, layouts) or how it works (databases, user authentication, logic)? Explain why.]</p>
        <p>Both. Because both are important if we want our website to be perfect, enjoyable, and visually appealing to the users to create a positive first impression.</p>
        
        <p>[Are there specific technologies or frameworks you are eager to learn (e.g., React, Tailwind CSS, Node.js, Next.js)?]</p>
        <p>For me, React, CSS, Node.js, and Next.js because they are the popular frameworks and tools that are used today in the industry.</p>
        
        <p>[What is one specific feature you’ve seen on a modern website that you’ve always wondered how to build?]</p>
        <p> (i have seen many features that i always wonder how they do it one of it is the animation of the website cause its so visually appealing)</p>
          
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}