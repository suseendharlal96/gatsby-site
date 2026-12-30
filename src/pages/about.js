import React from "react"
import Layout from "../components/layout"
import SEO from "../components/seo"
import { graphql, useStaticQuery } from "gatsby"
// import Typist from "react-typist"
import Title from "../components/Title"
import Image from "gatsby-image"
const About = () => {
  const data = useStaticQuery(graphql`
    query {
      aboutme: allContentfulAboutMe {
        nodes {
          aboutMe {
            childMarkdownRemark {
              html
            }
          }
          about {
            description
            fluid(maxWidth: 650, maxHeight: 650) {
              ...GatsbyContentfulFluid
            }
          }
        }
      }
    }
  `)

  const entry = data.aboutme.nodes[0]
  const aboutMe = entry?.aboutMe?.childMarkdownRemark?.html
  const image = entry?.about
  const stack = [
    { id: "1", title: "HTML" },
    { id: "2", title: "CSS" },
    { id: "3", title: "Javascript" },
    { id: "4", title: "React" },
    { id: "5", title: "Node" },
    { id: "6", title: "Angular" },
    { id: "7", title: "Vue" },
    { id: "8", title: "MongoDb" },
    { id: "9", title: "GatsbyJS" },
    { id: "10", title: "GraphQL" },
  ]
  return (
    <Layout>
      <SEO title="About Me" description="about suseendhar" />
      <section className="content-animate about-page">
        <div className="section-center about-center">
          {image?.fluid && (
            <Image
              data-sal="slide-left"
              data-sal-delay="500"
              data-sal-easing="ease"
              fluid={image.fluid}
              alt={image.description || ""}
              className="about-img"
            />
          )}
          <article className="about-text">
            <Title title="About Me" />
            {aboutMe && (
              <div
                data-sal="slide-right"
                data-sal-delay="500"
                data-sal-easing="ease"
                dangerouslySetInnerHTML={{ __html: aboutMe }}
              />
            )}
            <div className="about-stack">
              {stack.map(item => {
                return <span key={item.id}>{item.title}</span>
              })}
            </div>
          </article>
        </div>
      </section>
    </Layout>
  )
}

export default About
