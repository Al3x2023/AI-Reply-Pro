'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useToast } from '@/components/ui/use-toast'
import { MessageSquare, Zap, Clock, Shield, Star, ChevronRight, LogIn, UserPlus, Menu, X, Copy, Check, Sparkles, Loader2, Settings, History, HelpCircle, LogOut, CreditCard, Building2, Send, Plus, Trash2, Edit2, Save, MessageCircle, Globe, RefreshCw, Download, BarChart3, BookMarked, Moon, Sun, TrendingUp, FileText, Bookmark, Wand2 } from 'lucide-react'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'

// Landing Page Component
function LandingPage({ onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              AI Reply Pro
            </span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-600 hover:text-blue-600 transition">Características</a>
            <a href="#pricing" className="text-gray-600 hover:text-blue-600 transition">Precios</a>
            <a href="#faq" className="text-gray-600 hover:text-blue-600 transition">FAQ</a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" onClick={() => onNavigate('login')}>
              <LogIn className="w-4 h-4 mr-2" />
              Iniciar Sesión
            </Button>
            <Button onClick={() => onNavigate('register')} className="bg-gradient-to-r from-blue-600 to-indigo-600">
              <UserPlus className="w-4 h-4 mr-2" />
              Registrarse
            </Button>
          </div>

          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t p-4 space-y-4">
            <a href="#features" className="block text-gray-600">Características</a>
            <a href="#pricing" className="block text-gray-600">Precios</a>
            <Button variant="ghost" className="w-full" onClick={() => onNavigate('login')}>Iniciar Sesión</Button>
            <Button className="w-full" onClick={() => onNavigate('register')}>Registrarse</Button>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge className="mb-6 bg-blue-100 text-blue-700 hover:bg-blue-100">
            <Zap className="w-3 h-3 mr-1" /> Potenciado por IA Groq - Ultra Rápido
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-900 bg-clip-text text-transparent leading-tight">
            Respuestas Perfectas para tu Negocio en Segundos
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Genera respuestas profesionales para WhatsApp, Instagram y Facebook. Personalizado para tu negocio, con tu tono de voz.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => onNavigate('register')} className="bg-gradient-to-r from-blue-600 to-indigo-600 text-lg px-8">
              Comenzar Gratis <ChevronRight className="ml-2" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8">
              Ver Demo
            </Button>
          </div>
          <p className="mt-4 text-sm text-gray-500">Solo $3/mes después del trial • Cancela cuando quieras</p>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Todo lo que necesitas</h2>
            <p className="text-gray-600 text-lg">Herramientas diseñadas para pequeños negocios</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-blue-200 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle>Respuestas Instantáneas</CardTitle>
                <CardDescription>
                  Genera respuestas en menos de 1 segundo gracias a Groq, la IA más rápida del mercado.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-blue-200 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                  <MessageSquare className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle>Personalizado para Ti</CardTitle>
                <CardDescription>
                  Configura tu negocio, FAQs y tono de voz. La IA aprende de tu estilo.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-blue-200 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle>Ahorra Tiempo</CardTitle>
                <CardDescription>
                  Deja de escribir las mismas respuestas. Copia y pega en segundos.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Precio Simple y Justo</h2>
            <p className="text-gray-600 text-lg">Sin sorpresas, sin compromisos</p>
          </div>

          <Card className="max-w-md mx-auto border-2 border-blue-200 shadow-xl">
            <CardHeader className="text-center pb-2">
              <Badge className="w-fit mx-auto mb-4 bg-blue-600">Más Popular</Badge>
              <CardTitle className="text-2xl">Plan Pro</CardTitle>
              <div className="mt-4">
                <span className="text-5xl font-bold">$3</span>
                <span className="text-gray-600">/mes</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-3">
                {[
                  'Respuestas ilimitadas con IA',
                  'Configuración de negocio',
                  'FAQs personalizadas',
                  'Historial de respuestas',
                  'Soporte por email',
                  'Español e Inglés'
                ].map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full mt-6 bg-gradient-to-r from-blue-600 to-indigo-600" size="lg" onClick={() => onNavigate('register')}>
                Comenzar Ahora
              </Button>
              <p className="text-center text-sm text-gray-500">7 días de prueba gratis</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">AI Reply Pro</span>
            </div>
            <div className="flex gap-6 text-sm text-gray-400">
              <button onClick={() => onNavigate('terms')} className="hover:text-white transition">Términos</button>
              <button onClick={() => onNavigate('privacy')} className="hover:text-white transition">Privacidad</button>
              <a href="mailto:soporte@aireplypro.com" className="hover:text-white transition">Contacto</a>
            </div>
          </div>
          <Separator className="my-8 bg-gray-800" />
          <p className="text-center text-gray-500 text-sm">
            © 2025 AI Reply Pro. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}

// Auth Form Component
function AuthForm({ mode, onNavigate, onAuth }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register'
      const body = mode === 'login' 
        ? { email, password }
        : { email, password, name }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Error en la autenticación')
      }

      toast({
        title: mode === 'login' ? '¡Bienvenido!' : '¡Cuenta creada!',
        description: mode === 'login' ? 'Has iniciado sesión correctamente' : 'Tu cuenta ha sido creada exitosamente'
      })

      onAuth(data.user)
    } catch (error) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive'
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center">
              <MessageSquare className="w-8 h-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl">
            {mode === 'login' ? 'Iniciar Sesión' : 'Crear Cuenta'}
          </CardTitle>
          <CardDescription>
            {mode === 'login' 
              ? 'Accede a tu cuenta de AI Reply Pro' 
              : 'Comienza a generar respuestas con IA'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div className="space-y-2">
                <Label htmlFor="name">Nombre</Label>
                <Input 
                  id="name" 
                  placeholder="Tu nombre" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Contraseña</Label>
              <Input 
                id="password" 
                type="password" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>
            <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600" disabled={loading}>
              {loading ? (
                <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Cargando...</>
              ) : (
                mode === 'login' ? 'Iniciar Sesión' : 'Crear Cuenta'
              )}
            </Button>
          </form>
          <div className="mt-6 text-center text-sm">
            {mode === 'login' ? (
              <p>
                ¿No tienes cuenta?{' '}
                <button onClick={() => onNavigate('register')} className="text-blue-600 hover:underline font-medium">
                  Regístrate
                </button>
              </p>
            ) : (
              <p>
                ¿Ya tienes cuenta?{' '}
                <button onClick={() => onNavigate('login')} className="text-blue-600 hover:underline font-medium">
                  Inicia sesión
                </button>
              </p>
            )}
          </div>
          <div className="mt-4 text-center">
            <button onClick={() => onNavigate('landing')} className="text-gray-500 text-sm hover:underline">
              ← Volver al inicio
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Dashboard Component
function Dashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('generator')
  const [business, setBusiness] = useState(null)
  const [faqs, setFaqs] = useState([])
  const [history, setHistory] = useState([])
  const [templates, setTemplates] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [darkMode, setDarkMode] = useState(false)
  const { toast } = useToast()

  // Generator state
  const [customerMessage, setCustomerMessage] = useState('')
  const [aiResponse, setAiResponse] = useState('')
  const [editedResponse, setEditedResponse] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [generating, setGenerating] = useState(false)
  const [copied, setCopied] = useState(false)
  const [quickResponses, setQuickResponses] = useState([])
  const [loadingQuick, setLoadingQuick] = useState(false)

  // Business form state
  const [businessForm, setBusinessForm] = useState({
    name: '',
    type: 'restaurant',
    description: '',
    tone: 'friendly',
    language: 'es'
  })

  // FAQ form state
  const [newFaq, setNewFaq] = useState({ question: '', answer: '' })
  
  // Template state
  const [newTemplateName, setNewTemplateName] = useState('')
  const [showSaveTemplate, setShowSaveTemplate] = useState(false)

  useEffect(() => {
    loadData()
    // Check for dark mode preference
    if (typeof window !== 'undefined') {
      const savedMode = localStorage.getItem('darkMode')
      if (savedMode === 'true') {
        setDarkMode(true)
        document.documentElement.classList.add('dark')
      }
    }
  }, [])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    if (typeof window !== 'undefined') {
      localStorage.setItem('darkMode', (!darkMode).toString())
      document.documentElement.classList.toggle('dark')
    }
  }

  const loadData = async () => {
    setLoading(true)
    try {
      const [businessRes, faqsRes, historyRes, templatesRes, statsRes] = await Promise.all([
        fetch(`/api/business?userId=${user.id}`),
        fetch(`/api/faqs?userId=${user.id}`),
        fetch(`/api/history?userId=${user.id}`),
        fetch(`/api/templates?userId=${user.id}`),
        fetch(`/api/stats?userId=${user.id}`)
      ])

      if (businessRes.ok) {
        const businessData = await businessRes.json()
        if (businessData.business) {
          setBusiness(businessData.business)
          setBusinessForm(businessData.business)
        }
      }

      if (faqsRes.ok) {
        const faqsData = await faqsRes.json()
        setFaqs(faqsData.faqs || [])
      }

      if (historyRes.ok) {
        const historyData = await historyRes.json()
        setHistory(historyData.history || [])
      }

      if (templatesRes.ok) {
        const templatesData = await templatesRes.json()
        setTemplates(templatesData.templates || [])
      }

      if (statsRes.ok) {
        const statsData = await statsRes.json()
        setStats(statsData.stats || null)
      }
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleGenerate = async () => {
    if (!customerMessage.trim()) {
      toast({
        title: 'Mensaje requerido',
        description: 'Pega el mensaje del cliente para generar una respuesta',
        variant: 'destructive'
      })
      return
    }

    if (!business) {
      toast({
        title: 'Configura tu negocio',
        description: 'Primero debes configurar los datos de tu negocio en Ajustes',
        variant: 'destructive'
      })
      setActiveTab('settings')
      return
    }

    setGenerating(true)
    setAiResponse('')
    setEditedResponse('')
    setIsEditing(false)
    setQuickResponses([])

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          customerMessage,
          userId: user.id
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Error al generar respuesta')
      }

      setAiResponse(data.response)
      setEditedResponse(data.response)
      loadData() // Refresh history and stats

      toast({
        title: '✨ Respuesta generada',
        description: 'Lista para copiar y enviar'
      })
    } catch (error) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive'
      })
    } finally {
      setGenerating(false)
    }
  }

  const handleRegenerate = async (style) => {
    if (!customerMessage.trim()) return

    setGenerating(true)
    try {
      const response = await fetch('/api/regenerate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          customerMessage,
          userId: user.id,
          style
        })
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.error)

      setAiResponse(data.response)
      setEditedResponse(data.response)
      setIsEditing(false)

      toast({
        title: `✨ Regenerado (${style})`,
        description: 'Nueva versión lista'
      })
    } catch (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' })
    } finally {
      setGenerating(false)
    }
  }

  const handleQuickResponses = async () => {
    if (!customerMessage.trim()) return

    setLoadingQuick(true)
    try {
      const response = await fetch('/api/quick-responses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customerMessage, userId: user.id })
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.error)

      setQuickResponses(data.responses || [])
    } catch (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' })
    } finally {
      setLoadingQuick(false)
    }
  }

  const handleCopy = async (text) => {
    const textToCopy = text || (isEditing ? editedResponse : aiResponse)
    await navigator.clipboard.writeText(textToCopy)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
    toast({ title: '¡Copiado!', description: 'Respuesta copiada al portapapeles' })
  }

  const handleSaveTemplate = async () => {
    if (!newTemplateName.trim() || !aiResponse.trim()) {
      toast({ title: 'Error', description: 'Nombre y respuesta requeridos', variant: 'destructive' })
      return
    }

    try {
      const response = await fetch('/api/templates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          name: newTemplateName,
          content: isEditing ? editedResponse : aiResponse,
          category: 'general'
        })
      })

      if (!response.ok) throw new Error('Error al guardar')

      setNewTemplateName('')
      setShowSaveTemplate(false)
      loadData()
      toast({ title: '✨ Plantilla guardada', description: 'Puedes reutilizarla desde la pestaña Plantillas' })
    } catch (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' })
    }
  }

  const handleUseTemplate = async (template) => {
    setAiResponse(template.content)
    setEditedResponse(template.content)
    setIsEditing(false)
    
    // Increment use count
    await fetch(`/api/templates/${template.id}/use`, { method: 'POST' })
    
    toast({ title: '📝 Plantilla cargada', description: 'Lista para copiar o editar' })
  }

  const handleDeleteTemplate = async (templateId) => {
    try {
      await fetch(`/api/templates/${templateId}`, { method: 'DELETE' })
      loadData()
      toast({ title: 'Plantilla eliminada' })
    } catch (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' })
    }
  }

  const handleExportHistory = async () => {
    try {
      const response = await fetch(`/api/export/history?userId=${user.id}`)
      if (!response.ok) throw new Error('Error al exportar')
      
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'historial-ai-reply-pro.csv'
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      a.remove()
      
      toast({ title: '📥 Exportado', description: 'Archivo CSV descargado' })
    } catch (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' })
    }
  }

  const handleSaveBusiness = async () => {
    try {
      const response = await fetch('/api/business', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...businessForm, userId: user.id })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Error al guardar')
      }

      setBusiness(data.business)
      toast({ title: '¡Guardado!', description: 'Configuración del negocio actualizada' })
    } catch (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' })
    }
  }

  const handleAddFaq = async () => {
    if (!newFaq.question.trim() || !newFaq.answer.trim()) {
      toast({ title: 'Error', description: 'Completa pregunta y respuesta', variant: 'destructive' })
      return
    }

    try {
      const response = await fetch('/api/faqs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newFaq, userId: user.id })
      })

      if (!response.ok) throw new Error('Error al guardar FAQ')

      setNewFaq({ question: '', answer: '' })
      loadData()
      toast({ title: '¡FAQ agregada!' })
    } catch (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' })
    }
  }

  const handleDeleteFaq = async (faqId) => {
    try {
      await fetch(`/api/faqs/${faqId}`, { method: 'DELETE' })
      loadData()
      toast({ title: 'FAQ eliminada' })
    } catch (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' })
    }
  }

  const handleSubscribe = async () => {
    try {
      const response = await fetch('/api/stripe/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          userId: user.id,
          originUrl: window.location.origin
        })
      })

      const data = await response.json()

      if (data.url) {
        window.location.href = data.url
      } else {
        throw new Error('No checkout URL received')
      }
    } catch (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' })
    }
  }

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <Loader2 className={`w-8 h-8 animate-spin ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
      </div>
    )
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Sidebar */}
      <aside className={`fixed left-0 top-0 h-full w-64 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'} border-r p-4 hidden md:block`}>
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
            <span className={`font-bold text-lg ${darkMode ? 'text-white' : ''}`}>AI Reply Pro</span>
          </div>
          <Button variant="ghost" size="sm" onClick={toggleDarkMode} className="p-2">
            {darkMode ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4" />}
          </Button>
        </div>

        <nav className="space-y-2">
          {[
            { id: 'generator', icon: Sparkles, label: 'Generador' },
            { id: 'templates', icon: BookMarked, label: 'Plantillas' },
            { id: 'faqs', icon: HelpCircle, label: 'FAQs' },
            { id: 'history', icon: History, label: 'Historial' },
            { id: 'stats', icon: BarChart3, label: 'Estadísticas' },
            { id: 'settings', icon: Settings, label: 'Ajustes' }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                activeTab === item.id 
                  ? 'bg-blue-50 text-blue-600' 
                  : darkMode ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          {user.subscriptionStatus !== 'active' && (
            <Card className="mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
              <CardContent className="p-4">
                <p className="text-sm font-medium mb-2">Plan Gratuito</p>
                <Button size="sm" variant="secondary" onClick={handleSubscribe}>
                  <CreditCard className="w-4 h-4 mr-2" />
                  Upgrade $3/mes
                </Button>
              </CardContent>
            </Card>
          )}
          <Button variant="ghost" className={`w-full justify-start ${darkMode ? 'text-gray-300' : 'text-gray-600'}`} onClick={onLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Cerrar Sesión
          </Button>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className={`md:hidden fixed top-0 left-0 right-0 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'} border-b p-4 z-50`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-white" />
            </div>
            <span className={`font-bold ${darkMode ? 'text-white' : ''}`}>AI Reply Pro</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={toggleDarkMode} className="p-2">
              {darkMode ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4" />}
            </Button>
            <Select value={activeTab} onValueChange={setActiveTab}>
              <SelectTrigger className="w-36">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="generator">Generador</SelectItem>
                <SelectItem value="templates">Plantillas</SelectItem>
                <SelectItem value="faqs">FAQs</SelectItem>
                <SelectItem value="history">Historial</SelectItem>
                <SelectItem value="stats">Estadísticas</SelectItem>
                <SelectItem value="settings">Ajustes</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="md:ml-64 p-4 md:p-8 pt-20 md:pt-8">
        <div className="max-w-5xl mx-auto">
          
          {/* Generator Tab - IMPROVED */}
          {activeTab === 'generator' && (
            <div className="space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : ''}`}>Generador de Respuestas</h1>
                  <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Pega el mensaje de tu cliente y genera respuestas profesionales</p>
                </div>
                {stats && (
                  <Badge variant="outline" className="hidden md:flex gap-1">
                    <TrendingUp className="w-3 h-3" />
                    {stats.todayResponses} hoy
                  </Badge>
                )}
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                {/* Input Card */}
                <Card className={darkMode ? 'bg-gray-800 border-gray-700' : ''}>
                  <CardHeader>
                    <CardTitle className={`flex items-center gap-2 ${darkMode ? 'text-white' : ''}`}>
                      <MessageCircle className="w-5 h-5" />
                      Mensaje del Cliente
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Textarea
                      placeholder="Ej: ¿A qué hora abren hoy? ¿Tienen mesa para dos?"
                      value={customerMessage}
                      onChange={(e) => setCustomerMessage(e.target.value)}
                      rows={5}
                      className={`resize-none ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : ''}`}
                    />
                    
                    {/* Quick Responses Button */}
                    <div className="flex gap-2">
                      <Button 
                        onClick={handleGenerate} 
                        disabled={generating || !customerMessage.trim()}
                        className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600"
                      >
                        {generating ? (
                          <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Generando...</>
                        ) : (
                          <><Sparkles className="w-4 h-4 mr-2" /> Generar Respuesta</>
                        )}
                      </Button>
                      <Button 
                        variant="outline" 
                        onClick={handleQuickResponses}
                        disabled={loadingQuick || !customerMessage.trim()}
                        title="Respuestas rápidas"
                      >
                        {loadingQuick ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
                      </Button>
                    </div>

                    {/* Quick Responses */}
                    {quickResponses.length > 0 && (
                      <div className="space-y-2">
                        <p className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Respuestas rápidas:</p>
                        {quickResponses.map((resp, idx) => (
                          <div 
                            key={idx} 
                            className={`p-3 rounded-lg border cursor-pointer hover:border-blue-400 transition ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50'}`}
                            onClick={() => handleCopy(resp)}
                          >
                            <p className={`text-sm ${darkMode ? 'text-gray-200' : ''}`}>{resp}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Output Card */}
                <Card className={`border-green-200 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-green-50/30'}`}>
                  <CardHeader>
                    <CardTitle className={`flex items-center gap-2 ${darkMode ? 'text-white' : ''}`}>
                      <Sparkles className="w-5 h-5 text-green-600" />
                      Respuesta Sugerida
                      {aiResponse && (
                        <Badge variant="secondary" className="ml-auto text-green-600">
                          Groq • Gratis
                        </Badge>
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {generating ? (
                      <div className="flex flex-col items-center justify-center py-12 space-y-4">
                        <Loader2 className="w-10 h-10 animate-spin text-green-600" />
                        <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Groq está pensando... ⚡</p>
                      </div>
                    ) : aiResponse ? (
                      <div className="space-y-4">
                        {/* Response Display/Edit */}
                        <div className="relative">
                          {isEditing ? (
                            <Textarea
                              value={editedResponse}
                              onChange={(e) => setEditedResponse(e.target.value)}
                              rows={6}
                              className={`resize-none ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : ''}`}
                            />
                          ) : (
                            <div className={`p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-white'}`}>
                              <p className={`whitespace-pre-wrap ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>
                                {editedResponse || aiResponse}
                              </p>
                            </div>
                          )}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap gap-2">
                          <Button size="sm" variant={isEditing ? "default" : "outline"} onClick={() => setIsEditing(!isEditing)}>
                            <Edit2 className="w-4 h-4 mr-1" />
                            {isEditing ? 'Listo' : 'Editar'}
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleCopy()}>
                            {copied ? <Check className="w-4 h-4 mr-1" /> : <Copy className="w-4 h-4 mr-1" />}
                            {copied ? 'Copiado' : 'Copiar'}
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => setShowSaveTemplate(true)}>
                            <Bookmark className="w-4 h-4 mr-1" />
                            Guardar
                          </Button>
                        </div>

                        {/* Regenerate Options */}
                        <div className="pt-4 border-t">
                          <p className={`text-sm mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Regenerar con estilo:</p>
                          <div className="flex flex-wrap gap-2">
                            {[
                              { style: 'shorter', label: '✂️ Más corta' },
                              { style: 'longer', label: '📝 Más detallada' },
                              { style: 'formal', label: '👔 Formal' },
                              { style: 'casual', label: '😊 Casual' },
                              { style: 'emoji', label: '🎉 Con emojis' },
                              { style: 'bullet', label: '📋 Lista' }
                            ].map(({ style, label }) => (
                              <Button 
                                key={style}
                                size="sm" 
                                variant="ghost"
                                className="text-xs"
                                onClick={() => handleRegenerate(style)}
                                disabled={generating}
                              >
                                {label}
                              </Button>
                            ))}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className={`text-center py-12 border-2 border-dashed rounded-lg ${darkMode ? 'border-gray-600' : ''}`}>
                        <Zap className={`w-12 h-12 mx-auto mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-300'}`} />
                        <p className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Tu respuesta aparecerá aquí</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Save Template Dialog */}
              <Dialog open={showSaveTemplate} onOpenChange={setShowSaveTemplate}>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Guardar como Plantilla</DialogTitle>
                    <DialogDescription>
                      Dale un nombre a esta respuesta para reutilizarla después
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <Input
                      placeholder="Ej: Respuesta a horarios"
                      value={newTemplateName}
                      onChange={(e) => setNewTemplateName(e.target.value)}
                    />
                    <div className={`p-3 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
                      <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        {(isEditing ? editedResponse : aiResponse)?.substring(0, 200)}...
                      </p>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setShowSaveTemplate(false)}>Cancelar</Button>
                    <Button onClick={handleSaveTemplate}>Guardar Plantilla</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          )}

          {/* Templates Tab - NEW */}
          {activeTab === 'templates' && (
            <div className="space-y-6">
              <div>
                <h1 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : ''}`}>Plantillas Guardadas</h1>
                <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Respuestas que guardaste para reutilizar</p>
              </div>

              {templates.length === 0 ? (
                <Card className={darkMode ? 'bg-gray-800 border-gray-700' : ''}>
                  <CardContent className="py-12 text-center">
                    <BookMarked className={`w-12 h-12 mx-auto mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-300'}`} />
                    <p className={darkMode ? 'text-gray-400' : 'text-gray-500'}>No tienes plantillas guardadas</p>
                    <p className={`text-sm mt-2 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                      Genera una respuesta y haz clic en "Guardar" para crear una plantilla
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid md:grid-cols-2 gap-4">
                  {templates.map((template) => (
                    <Card key={template.id} className={darkMode ? 'bg-gray-800 border-gray-700' : ''}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className={`font-medium ${darkMode ? 'text-white' : ''}`}>{template.name}</h3>
                            <p className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                              Usada {template.useCount || 0} veces
                            </p>
                          </div>
                          <Button variant="ghost" size="sm" onClick={() => handleDeleteTemplate(template.id)}>
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </div>
                        <p className={`text-sm mb-3 line-clamp-3 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                          {template.content}
                        </p>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="flex-1" onClick={() => handleUseTemplate(template)}>
                            <FileText className="w-4 h-4 mr-1" />
                            Usar
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleCopy(template.content)}>
                            <Copy className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Stats Tab - NEW */}
          {activeTab === 'stats' && (
            <div className="space-y-6">
              <div>
                <h1 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : ''}`}>Estadísticas</h1>
                <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Tu actividad en AI Reply Pro</p>
              </div>

              {stats ? (
                <>
                  <div className="grid md:grid-cols-4 gap-4">
                    <Card className={darkMode ? 'bg-gray-800 border-gray-700' : ''}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Total Respuestas</p>
                            <p className={`text-3xl font-bold ${darkMode ? 'text-white' : ''}`}>{stats.totalResponses}</p>
                          </div>
                          <MessageSquare className="w-10 h-10 text-blue-500 opacity-50" />
                        </div>
                      </CardContent>
                    </Card>
                    <Card className={darkMode ? 'bg-gray-800 border-gray-700' : ''}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Hoy</p>
                            <p className={`text-3xl font-bold ${darkMode ? 'text-white' : ''}`}>{stats.todayResponses}</p>
                          </div>
                          <TrendingUp className="w-10 h-10 text-green-500 opacity-50" />
                        </div>
                      </CardContent>
                    </Card>
                    <Card className={darkMode ? 'bg-gray-800 border-gray-700' : ''}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Esta Semana</p>
                            <p className={`text-3xl font-bold ${darkMode ? 'text-white' : ''}`}>{stats.weeklyResponses}</p>
                          </div>
                          <BarChart3 className="w-10 h-10 text-purple-500 opacity-50" />
                        </div>
                      </CardContent>
                    </Card>
                    <Card className={darkMode ? 'bg-gray-800 border-gray-700' : ''}>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Plantillas</p>
                            <p className={`text-3xl font-bold ${darkMode ? 'text-white' : ''}`}>{stats.totalTemplates}</p>
                          </div>
                          <BookMarked className="w-10 h-10 text-orange-500 opacity-50" />
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className={darkMode ? 'bg-gray-800 border-gray-700' : ''}>
                    <CardHeader>
                      <CardTitle className={darkMode ? 'text-white' : ''}>Actividad Semanal</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-end gap-2 h-40">
                        {Object.entries(stats.responsesByDay || {}).slice(-7).map(([day, count]) => (
                          <div key={day} className="flex-1 flex flex-col items-center">
                            <div 
                              className="w-full bg-blue-500 rounded-t transition-all"
                              style={{ height: `${Math.max((count / Math.max(...Object.values(stats.responsesByDay))) * 100, 10)}%` }}
                            />
                            <p className={`text-xs mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                              {new Date(day).toLocaleDateString('es', { weekday: 'short' })}
                            </p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </>
              ) : (
                <Card className={darkMode ? 'bg-gray-800 border-gray-700' : ''}>
                  <CardContent className="py-12 text-center">
                    <BarChart3 className={`w-12 h-12 mx-auto mb-4 ${darkMode ? 'text-gray-600' : 'text-gray-300'}`} />
                    <p className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Genera algunas respuestas para ver tus estadísticas</p>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="generator">Generador</SelectItem>
              <SelectItem value="faqs">FAQs</SelectItem>
              <SelectItem value="history">Historial</SelectItem>
              <SelectItem value="settings">Ajustes</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </header>

      {/* Main Content */}
      <main className="md:ml-64 p-4 md:p-8 pt-20 md:pt-8">
        <div className="max-w-4xl mx-auto">
          {/* Generator Tab */}
          {activeTab === 'generator' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold mb-2">Generador de Respuestas</h1>
                <p className="text-gray-600">Pega el mensaje de tu cliente y genera una respuesta profesional</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Input Card */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageCircle className="w-5 h-5" />
                      Mensaje del Cliente
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Textarea
                      placeholder="Ej: ¿A qué hora abren hoy? ¿Tienen mesa para dos?"
                      value={customerMessage}
                      onChange={(e) => setCustomerMessage(e.target.value)}
                      rows={6}
                      className="resize-none"
                    />
                    <Button 
                      onClick={handleGenerate} 
                      disabled={generating || !customerMessage.trim()}
                      className="w-full bg-gradient-to-r from-blue-600 to-indigo-600"
                    >
                      {generating ? (
                        <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Generando...</>
                      ) : (
                        <><Sparkles className="w-4 h-4 mr-2" /> Generar Respuesta</>
                      )}
                    </Button>
                  </CardContent>
                </Card>

                {/* Output Card */}
                <Card className="border-green-200 bg-green-50/30">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-green-600" />
                      Respuesta Sugerida
                      {aiResponse && (
                        <Badge variant="secondary" className="ml-auto text-green-600">
                          Groq • Gratis
                        </Badge>
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {generating ? (
                      <div className="flex flex-col items-center justify-center py-12 space-y-4">
                        <Loader2 className="w-10 h-10 animate-spin text-green-600" />
                        <p className="text-sm text-gray-500">Groq está pensando... ⚡</p>
                      </div>
                    ) : aiResponse ? (
                      <div className="relative">
                        <div className="bg-white p-4 rounded-lg border">
                          <p className="whitespace-pre-wrap text-gray-700">{aiResponse}</p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          className="absolute top-2 right-2"
                          onClick={handleCopy}
                        >
                          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </Button>
                      </div>
                    ) : (
                      <div className="text-center py-12 border-2 border-dashed rounded-lg">
                        <Zap className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                        <p className="text-gray-500">Tu respuesta aparecerá aquí</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* FAQs Tab */}
          {activeTab === 'faqs' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold mb-2">Preguntas Frecuentes</h1>
                <p className="text-gray-600">La IA usará estas respuestas como contexto</p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Agregar Nueva FAQ</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label>Pregunta</Label>
                    <Input 
                      placeholder="¿Cuál es su horario?"
                      value={newFaq.question}
                      onChange={(e) => setNewFaq({...newFaq, question: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label>Respuesta</Label>
                    <Textarea 
                      placeholder="Abrimos de lunes a viernes de 9am a 6pm"
                      value={newFaq.answer}
                      onChange={(e) => setNewFaq({...newFaq, answer: e.target.value})}
                      rows={3}
                    />
                  </div>
                  <Button onClick={handleAddFaq}>
                    <Plus className="w-4 h-4 mr-2" /> Agregar FAQ
                  </Button>
                </CardContent>
              </Card>

              <div className="space-y-4">
                {faqs.length === 0 ? (
                  <Card>
                    <CardContent className="py-12 text-center text-gray-500">
                      <HelpCircle className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                      <p>No tienes FAQs aún. ¡Agrega algunas!</p>
                    </CardContent>
                  </Card>
                ) : (
                  faqs.map((faq) => (
                    <Card key={faq.id}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <p className="font-medium text-blue-600">{faq.question}</p>
                            <p className="text-gray-600 mt-1">{faq.answer}</p>
                          </div>
                          <Button variant="ghost" size="sm" onClick={() => handleDeleteFaq(faq.id)}>
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </div>
          )}

          {/* History Tab */}
          {activeTab === 'history' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold mb-2">Historial de Respuestas</h1>
                <p className="text-gray-600">Tus últimas respuestas generadas</p>
              </div>

              <div className="space-y-4">
                {history.length === 0 ? (
                  <Card>
                    <CardContent className="py-12 text-center text-gray-500">
                      <History className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                      <p>No hay respuestas en el historial</p>
                    </CardContent>
                  </Card>
                ) : (
                  history.map((item) => (
                    <Card key={item.id}>
                      <CardContent className="p-4 space-y-3">
                        <div>
                          <p className="text-sm text-gray-500">Cliente:</p>
                          <p className="text-gray-700">{item.customerMessage}</p>
                        </div>
                        <Separator />
                        <div>
                          <p className="text-sm text-green-600">Respuesta IA:</p>
                          <p className="text-gray-700">{item.aiResponse}</p>
                        </div>
                        <p className="text-xs text-gray-400">
                          {new Date(item.createdAt).toLocaleString('es')}
                        </p>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold mb-2">Configuración del Negocio</h1>
                <p className="text-gray-600">Personaliza cómo la IA responde por tu negocio</p>
              </div>

              <Card>
                <CardContent className="p-6 space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Nombre del Negocio</Label>
                      <Input 
                        placeholder="Mi Restaurante"
                        value={businessForm.name}
                        onChange={(e) => setBusinessForm({...businessForm, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Tipo de Negocio</Label>
                      <Select 
                        value={businessForm.type} 
                        onValueChange={(value) => setBusinessForm({...businessForm, type: value})}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="restaurant">Restaurante</SelectItem>
                          <SelectItem value="salon">Salón de Belleza</SelectItem>
                          <SelectItem value="workshop">Taller</SelectItem>
                          <SelectItem value="store">Tienda</SelectItem>
                          <SelectItem value="other">Otro</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Descripción del Negocio</Label>
                    <Textarea 
                      placeholder="Somos un restaurante de comida mexicana con 10 años de experiencia..."
                      value={businessForm.description}
                      onChange={(e) => setBusinessForm({...businessForm, description: e.target.value})}
                      rows={3}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Tono de Comunicación</Label>
                      <Select 
                        value={businessForm.tone} 
                        onValueChange={(value) => setBusinessForm({...businessForm, tone: value})}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="professional">Profesional</SelectItem>
                          <SelectItem value="friendly">Amigable</SelectItem>
                          <SelectItem value="fun">Divertido</SelectItem>
                          <SelectItem value="enthusiastic">Entusiasta</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Idioma de Respuestas</Label>
                      <Select 
                        value={businessForm.language} 
                        onValueChange={(value) => setBusinessForm({...businessForm, language: value})}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="es">Español</SelectItem>
                          <SelectItem value="en">English</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Button onClick={handleSaveBusiness} className="bg-gradient-to-r from-blue-600 to-indigo-600">
                    <Save className="w-4 h-4 mr-2" /> Guardar Configuración
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Suscripción</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">
                        {user.subscriptionStatus === 'active' ? 'Plan Pro' : 'Plan Gratuito'}
                      </p>
                      <p className="text-sm text-gray-500">
                        {user.subscriptionStatus === 'active' 
                          ? 'Respuestas ilimitadas' 
                          : 'Upgrade para respuestas ilimitadas'}
                      </p>
                    </div>
                    {user.subscriptionStatus !== 'active' && (
                      <Button onClick={handleSubscribe}>
                        <CreditCard className="w-4 h-4 mr-2" /> Upgrade $3/mes
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

// Privacy Policy Page
function PrivacyPolicy({ onNavigate }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <button onClick={() => onNavigate('landing')} className="flex items-center gap-2 hover:opacity-80">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              AI Reply Pro
            </span>
          </button>
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Política de Privacidad</h1>
        <p className="text-gray-500 mb-8">Última actualización: Junio 2025</p>
        
        <div className="prose prose-lg max-w-none space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Información que Recopilamos</h2>
            <p className="text-gray-700 mb-4">
              En AI Reply Pro, recopilamos la siguiente información para proporcionar nuestros servicios:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li><strong>Información de cuenta:</strong> Nombre, dirección de correo electrónico y contraseña encriptada.</li>
              <li><strong>Información del negocio:</strong> Nombre del negocio, tipo, descripción y preferencias de comunicación.</li>
              <li><strong>Contenido generado:</strong> Mensajes de clientes y respuestas generadas por IA.</li>
              <li><strong>Información de pago:</strong> Procesada de forma segura a través de Stripe. No almacenamos datos de tarjetas.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Cómo Usamos su Información</h2>
            <p className="text-gray-700 mb-4">Utilizamos su información para:</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Proporcionar y mejorar nuestros servicios de generación de respuestas con IA.</li>
              <li>Personalizar las respuestas según el contexto de su negocio.</li>
              <li>Procesar pagos y gestionar su suscripción.</li>
              <li>Enviar comunicaciones importantes sobre su cuenta o cambios en el servicio.</li>
              <li>Mejorar y optimizar nuestra plataforma.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Protección de Datos</h2>
            <p className="text-gray-700 mb-4">
              Implementamos medidas de seguridad técnicas y organizativas para proteger su información:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Encriptación de contraseñas con bcrypt.</li>
              <li>Conexiones seguras mediante HTTPS.</li>
              <li>Almacenamiento seguro en servidores protegidos.</li>
              <li>Acceso restringido a datos personales solo a personal autorizado.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Uso de IA y Procesamiento de Datos</h2>
            <p className="text-gray-700 mb-4">
              Utilizamos servicios de inteligencia artificial (Groq) para generar respuestas. Los mensajes enviados son procesados 
              para generar respuestas personalizadas. No utilizamos sus datos para entrenar modelos de IA de terceros.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Compartir Información</h2>
            <p className="text-gray-700 mb-4">
              No vendemos ni alquilamos su información personal. Podemos compartir datos con:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li><strong>Proveedores de servicios:</strong> Stripe para pagos, Groq para procesamiento de IA.</li>
              <li><strong>Requisitos legales:</strong> Cuando sea requerido por ley o para proteger nuestros derechos.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Sus Derechos</h2>
            <p className="text-gray-700 mb-4">Usted tiene derecho a:</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Acceder a sus datos personales.</li>
              <li>Rectificar información inexacta.</li>
              <li>Solicitar la eliminación de sus datos.</li>
              <li>Exportar sus datos en formato portable.</li>
              <li>Cancelar su suscripción en cualquier momento.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">7. Retención de Datos</h2>
            <p className="text-gray-700">
              Conservamos sus datos mientras mantenga una cuenta activa. Tras la cancelación, los datos se eliminan 
              dentro de 30 días, excepto cuando la ley requiera su retención.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">8. Contacto</h2>
            <p className="text-gray-700">
              Para consultas sobre privacidad, contáctenos en: <strong>privacy@aireplypro.com</strong>
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t">
          <Button variant="outline" onClick={() => onNavigate('landing')}>
            ← Volver al inicio
          </Button>
        </div>
      </main>
    </div>
  )
}

// Terms of Service Page
function TermsOfService({ onNavigate }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center gap-4">
          <button onClick={() => onNavigate('landing')} className="flex items-center gap-2 hover:opacity-80">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              AI Reply Pro
            </span>
          </button>
        </div>
      </header>
      
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Términos y Condiciones de Servicio</h1>
        <p className="text-gray-500 mb-8">Última actualización: Junio 2025</p>
        
        <div className="prose prose-lg max-w-none space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Aceptación de los Términos</h2>
            <p className="text-gray-700">
              Al acceder y utilizar AI Reply Pro ("el Servicio"), usted acepta estar sujeto a estos Términos y Condiciones. 
              Si no está de acuerdo con alguna parte de estos términos, no podrá acceder al Servicio.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Descripción del Servicio</h2>
            <p className="text-gray-700 mb-4">
              AI Reply Pro es una plataforma de software como servicio (SaaS) que proporciona:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Generación de respuestas automáticas mediante inteligencia artificial.</li>
              <li>Gestión de preguntas frecuentes para personalizar respuestas.</li>
              <li>Configuración de perfil de negocio para contextualizar las respuestas.</li>
              <li>Historial de respuestas generadas.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Registro y Cuenta</h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Debe proporcionar información precisa y completa al registrarse.</li>
              <li>Es responsable de mantener la confidencialidad de su contraseña.</li>
              <li>Debe notificarnos inmediatamente sobre cualquier uso no autorizado de su cuenta.</li>
              <li>Debe ser mayor de 18 años para usar el Servicio.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Suscripción y Pagos</h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li><strong>Precio:</strong> La suscripción mensual tiene un costo de $3.00 USD por mes.</li>
              <li><strong>Facturación:</strong> Se cobra mensualmente de forma automática.</li>
              <li><strong>Cancelación:</strong> Puede cancelar en cualquier momento. El acceso continuará hasta el final del período de facturación pagado.</li>
              <li><strong>Reembolsos:</strong> No se ofrecen reembolsos por períodos parciales. En caso de insatisfacción durante los primeros 7 días, puede solicitar un reembolso completo.</li>
              <li><strong>Cambios de precio:</strong> Nos reservamos el derecho de modificar los precios con 30 días de anticipación.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Uso Aceptable</h2>
            <p className="text-gray-700 mb-4">Usted acepta NO usar el Servicio para:</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Generar contenido ilegal, difamatorio, ofensivo o fraudulento.</li>
              <li>Enviar spam o comunicaciones no solicitadas.</li>
              <li>Violar derechos de propiedad intelectual de terceros.</li>
              <li>Intentar acceder sin autorización a nuestros sistemas.</li>
              <li>Revender o redistribuir el Servicio sin autorización.</li>
              <li>Usar el Servicio para actividades que violen leyes aplicables.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Propiedad Intelectual</h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>AI Reply Pro y su tecnología son propiedad exclusiva nuestra.</li>
              <li>Usted retiene la propiedad del contenido que ingresa (información de negocio, FAQs).</li>
              <li>Las respuestas generadas por IA pueden ser utilizadas libremente por usted para su negocio.</li>
              <li>Nos otorga licencia para usar su contenido únicamente para proporcionar el Servicio.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">7. Limitación de Responsabilidad</h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>El Servicio se proporciona "tal cual" sin garantías de ningún tipo.</li>
              <li>No garantizamos que las respuestas generadas por IA sean siempre precisas o apropiadas.</li>
              <li>Usted es responsable de revisar las respuestas antes de enviarlas a sus clientes.</li>
              <li>No seremos responsables por daños indirectos, incidentales o consecuentes.</li>
              <li>Nuestra responsabilidad total no excederá el monto pagado por usted en los últimos 12 meses.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">8. Indemnización</h2>
            <p className="text-gray-700">
              Usted acepta indemnizar y mantener indemne a AI Reply Pro de cualquier reclamo, daño, pérdida o gasto 
              (incluyendo honorarios legales) que surja de su uso del Servicio o violación de estos términos.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">9. Disponibilidad del Servicio</h2>
            <p className="text-gray-700">
              Nos esforzamos por mantener el Servicio disponible 24/7, pero no garantizamos disponibilidad ininterrumpida. 
              Podemos realizar mantenimiento programado con aviso previo cuando sea posible.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">10. Terminación</h2>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Podemos suspender o terminar su acceso por violación de estos términos.</li>
              <li>Usted puede cancelar su cuenta en cualquier momento desde la configuración.</li>
              <li>Tras la terminación, perderá acceso a sus datos después de 30 días.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">11. Modificaciones</h2>
            <p className="text-gray-700">
              Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios significativos 
              serán notificados por correo electrónico con al menos 30 días de anticipación.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">12. Ley Aplicable</h2>
            <p className="text-gray-700">
              Estos términos se regirán e interpretarán de acuerdo con las leyes aplicables, sin referencia a 
              conflictos de principios legales.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">13. Contacto</h2>
            <p className="text-gray-700">
              Para consultas sobre estos términos, contáctenos en: <strong>legal@aireplypro.com</strong>
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t">
          <Button variant="outline" onClick={() => onNavigate('landing')}>
            ← Volver al inicio
          </Button>
        </div>
      </main>
    </div>
  )
}

// Main App Component
export default function App() {
  const [page, setPage] = useState('landing')
  const [user, setUser] = useState(null)
  const [paymentProcessing, setPaymentProcessing] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true)
  const { toast } = useToast()

  const pollPaymentStatus = async (sessionId, attempts = 0) => {
    const maxAttempts = 10
    if (attempts >= maxAttempts) {
      setPaymentProcessing(false)
      toast({
        title: 'Verificación de pago',
        description: 'No pudimos verificar el pago. Por favor revisa tu email o contacta soporte.',
        variant: 'destructive'
      })
      return
    }

    try {
      const response = await fetch(`/api/stripe/status/${sessionId}`)
      const data = await response.json()
      
      if (data.payment_status === 'paid') {
        // Refresh user data
        const userRes = await fetch('/api/auth/session')
        if (userRes.ok) {
          const userData = await userRes.json()
          if (userData.user) {
            setUser(userData.user)
            setPage('dashboard')
            toast({
              title: '🎉 ¡Pago exitoso!',
              description: 'Tu suscripción Pro está activa. ¡Disfruta de respuestas ilimitadas!'
            })
          }
        }
        setPaymentProcessing(false)
      } else if (data.status !== 'complete') {
        setTimeout(() => pollPaymentStatus(sessionId, attempts + 1), 2000)
      } else {
        setPaymentProcessing(false)
      }
    } catch (error) {
      console.error('Error polling payment status:', error)
      if (attempts < maxAttempts - 1) {
        setTimeout(() => pollPaymentStatus(sessionId, attempts + 1), 2000)
      } else {
        setPaymentProcessing(false)
      }
    }
  }

  useEffect(() => {
    const initializeApp = async () => {
      // Check for payment success/cancel from URL params first
      const urlParams = new URLSearchParams(window.location.search)
      const paymentStatus = urlParams.get('payment')
      const sessionId = urlParams.get('session_id')
      
      // Clear URL params immediately
      if (paymentStatus || sessionId) {
        window.history.replaceState({}, '', window.location.pathname)
      }

      // Check for session
      try {
        const response = await fetch('/api/auth/session')
        if (response.ok) {
          const data = await response.json()
          if (data.user) {
            setUser(data.user)
            setPage('dashboard')
            
            // Now handle payment if there was one
            if (paymentStatus === 'success' && sessionId) {
              setPaymentProcessing(true)
              toast({
                title: 'Verificando pago...',
                description: 'Por favor espera mientras confirmamos tu pago.'
              })
              pollPaymentStatus(sessionId)
            }
          } else if (paymentStatus === 'success') {
            // User not logged in but came from payment - show login
            toast({
              title: 'Inicia sesión',
              description: 'Por favor inicia sesión para ver tu suscripción.',
            })
            setPage('login')
          }
        }
      } catch (error) {
        console.error('Session check failed:', error)
      }
      
      if (paymentStatus === 'cancelled') {
        toast({
          title: 'Pago cancelado',
          description: 'El proceso de pago fue cancelado. Puedes intentarlo de nuevo.',
          variant: 'destructive'
        })
      }
      
      setInitialLoading(false)
    }
    
    initializeApp()
  }, [])

  const handleAuth = (userData) => {
    setUser(userData)
    setPage('dashboard')
  }

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    setUser(null)
    setPage('landing')
  }

  if (initialLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse">
            <MessageSquare className="w-10 h-10 text-white" />
          </div>
          <Loader2 className="w-6 h-6 animate-spin mx-auto text-blue-600" />
          <p className="mt-2 text-gray-500">Cargando...</p>
        </div>
      </div>
    )
  }

  if (page === 'landing') {
    return <LandingPage onNavigate={setPage} />
  }

  if (page === 'login' || page === 'register') {
    return <AuthForm mode={page} onNavigate={setPage} onAuth={handleAuth} />
  }

  if (page === 'privacy') {
    return <PrivacyPolicy onNavigate={setPage} />
  }

  if (page === 'terms') {
    return <TermsOfService onNavigate={setPage} />
  }

  if (page === 'dashboard' && user) {
    return <Dashboard user={user} onLogout={handleLogout} />
  }

  return <LandingPage onNavigate={setPage} />
}
