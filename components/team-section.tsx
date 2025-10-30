import Image from "next/image"
import Link from "next/link"

const teamMembers = [
  {
    name: "Ms. Lois Boakye Dankwah",
    role: "Team Lead",
    image: "/images/team/lois-dankwah.png",
    linkedin: "https://www.linkedin.com/in/lois-boakye-dankwah-671236329/",
  },
  {
    name: "Mr. Richmond Owusu A.",
    role: "Tech Lead",
    image: "/images/team/richmond-agyei.png",
    linkedin: "https://www.linkedin.com/in/richmond-owusu-agyei-798819213/",
  },
  {
    name: "Mr. K. F. Franck Diderique",
    role: "Design & Brand Lead",
    image: "/images/team/franck-diderique.png",
    linkedin: "https://www.linkedin.com/in/kouokam-franck-diderique/",
  },
  {
    name: "Mr. Richard Bobie",
    role: "Deputy Design & Brand",
    image: "/images/team/richard-bobie.png",
    linkedin: "https://www.linkedin.com/in/richbob/",
  },
]

export function TeamSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-balance">Our Team</h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Meet the passionate individuals driving Sortify's mission to create a sustainable future through
              innovative waste management solutions.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <Link
                key={member.name}
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="relative overflow-hidden rounded-lg shadow-lg transition-transform duration-300 hover:scale-105">
                  <div className="aspect-square relative bg-muted">
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <div className="bg-[#22c55e] p-4 text-center">
                    <h3 className="text-white font-semibold text-lg mb-1">{member.name}</h3>
                    <p className="text-white/90 text-sm">{member.role}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
