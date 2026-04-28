'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { TrendingUp, Users, Award, Target, Mail, Phone, MapPin } from 'lucide-react'

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-primary">FX Academy</div>
          <div className="hidden md:flex gap-8">
            <a href="#about" className="text-foreground hover:text-primary transition">About</a>
            <a href="#courses" className="text-foreground hover:text-primary transition">Courses</a>
            <a href="#contact" className="text-foreground hover:text-primary transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Master Forex Trading with Expert Mentorship
          </h1>
          <p className="text-xl text-muted-foreground mb-8 text-balance">
            Learn proven trading strategies from Ebubechukwu Nwankwo, a dedicated forex trading mentor committed to your financial success.
          </p>
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            Start Your Journey
          </Button>
        </div>
      </section>

      {/* Mentor Profile Section */}
      <section id="about" className="py-20 px-4 bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg aspect-square flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl font-bold text-primary mb-2">EB</div>
                <p className="text-muted-foreground">Ebubechukwu Nwankwo</p>
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-4">Meet Your Mentor</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                <span className="font-semibold text-foreground">Ebubechukwu Nwankwo</span>, at just 24 years old, has already established himself as a dedicated forex trading professional and mentor. His passion for financial markets began early, and through years of rigorous study and hands-on experience, he has developed a deep expertise in forex trading strategies.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                With a commitment to sharing knowledge and empowering others, Ebubechukwu has dedicated himself to mentoring aspiring traders. His approach combines technical analysis, risk management, and disciplined trading psychology—the three pillars of successful forex trading.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                As a young professional trader, Ebubechukwu represents a new generation of financial experts who believe trading education should be accessible, practical, and results-driven. His mission is to help traders at all levels unlock their potential in the forex market.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Stats */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">24</div>
              <p className="text-muted-foreground">Years Young</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <p className="text-muted-foreground">Students Trained</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">8+</div>
              <p className="text-muted-foreground">Years Experience</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">98%</div>
              <p className="text-muted-foreground">Success Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-foreground mb-16">Why Learn From Me</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <TrendingUp className="w-10 h-10 text-primary mb-2" />
                <CardTitle>Proven Strategies</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Master battle-tested forex strategies that have generated consistent returns. Learn the exact methods I use to identify profitable trades.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Users className="w-10 h-10 text-primary mb-2" />
                <CardTitle>Personalized Mentorship</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Receive one-on-one guidance tailored to your trading goals and experience level. Get direct feedback on your trading decisions.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Award className="w-10 h-10 text-primary mb-2" />
                <CardTitle>Risk Management Focus</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Learn how to protect your capital while maximizing profits. Master position sizing, stop losses, and portfolio management.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <Target className="w-10 h-10 text-primary mb-2" />
                <CardTitle>Real-Time Market Analysis</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Access live trading sessions and market analysis. See how professional traders navigate market conditions in real-time.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-foreground mb-16">Forex Trading Programs</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Beginner Blueprint',
                price: '$199',
                description: 'Perfect for forex newcomers',
                features: [
                  'Forex fundamentals',
                  'Basic chart analysis',
                  'Risk management 101',
                  '30-day access',
                  'Email support',
                ],
              },
              {
                title: 'Professional Trader',
                price: '$499',
                description: 'For intermediate traders',
                features: [
                  'Advanced strategies',
                  'Technical analysis mastery',
                  'Live trading sessions',
                  '90-day access',
                  'Priority support',
                  'Trading journal template',
                ],
                featured: true,
              },
              {
                title: 'Elite Mentorship',
                price: '$1,299',
                description: 'Complete trading mastery',
                features: [
                  'One-on-one coaching',
                  'Custom strategy development',
                  'Unlimited trading calls',
                  '1-year access',
                  '24/7 VIP support',
                  'Exclusive research',
                  'Lifetime community access',
                ],
              },
            ].map((course, i) => (
              <Card key={i} className={course.featured ? 'border-primary border-2' : ''}>
                <CardHeader>
                  <CardTitle className="text-2xl">{course.title}</CardTitle>
                  <CardDescription>{course.description}</CardDescription>
                  <div className="text-3xl font-bold text-primary mt-4">{course.price}</div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {course.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-2 text-muted-foreground">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full mt-6 bg-primary text-primary-foreground hover:bg-primary/90">
                    Enroll Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-secondary/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-foreground mb-16">Get In Touch</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-semibold text-foreground mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">Email</p>
                    <p className="text-muted-foreground">ebubechukwu@forexacademy.com</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">Phone</p>
                    <p className="text-muted-foreground">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground">Location</p>
                    <p className="text-muted-foreground">Available Worldwide</p>
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Name</label>
                <Input
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-background border-border"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-background border-border"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                <Textarea
                  placeholder="Tell me about your trading goals..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-background border-border"
                />
              </div>
              <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">FX Academy</h4>
              <p className="text-sm opacity-80">Master forex trading with expert mentorship from Ebubechukwu Nwankwo.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="text-sm space-y-2 opacity-80">
                <li><a href="#about" className="hover:opacity-100">About</a></li>
                <li><a href="#courses" className="hover:opacity-100">Courses</a></li>
                <li><a href="#contact" className="hover:opacity-100">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Resources</h4>
              <ul className="text-sm space-y-2 opacity-80">
                <li><a href="#" className="hover:opacity-100">Blog</a></li>
                <li><a href="#" className="hover:opacity-100">Guides</a></li>
                <li><a href="#" className="hover:opacity-100">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Connect</h4>
              <ul className="text-sm space-y-2 opacity-80">
                <li><a href="#" className="hover:opacity-100">Twitter</a></li>
                <li><a href="#" className="hover:opacity-100">LinkedIn</a></li>
                <li><a href="#" className="hover:opacity-100">YouTube</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm opacity-80">
            <p>&copy; 2024 FX Academy. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
