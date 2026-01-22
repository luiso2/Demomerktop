'use client'

import { useRouter } from 'next/navigation'
import { useCallback } from 'react'
import { toast } from 'sonner'

export type DemoAction = 'navigate' | 'openModal' | 'updateData' | 'download'

interface NavigationOptions {
  path: string
  replace?: boolean
}

interface ToastOptions {
  title: string
  description?: string
  duration?: number
}

/**
 * Hook reutilizable para acciones demo en templates
 * Proporciona métodos para navegar, abrir modales, actualizar datos y descargar archivos
 */
export function useDemoNavigation() {
  const router = useRouter()

  const navigate = useCallback(
    (options: NavigationOptions | string) => {
      const config = typeof options === 'string' 
        ? { path: options, replace: false }
        : options

      if (config.replace) {
        router.replace(config.path)
      } else {
        router.push(config.path)
      }
    },
    [router]
  )

  const showSuccess = useCallback((options: ToastOptions) => {
    toast.success(options.title, {
      description: options.description,
      duration: options.duration ?? 3000,
    })
  }, [])

  const showError = useCallback((options: ToastOptions) => {
    toast.error(options.title, {
      description: options.description,
      duration: options.duration ?? 3000,
    })
  }, [])

  const showInfo = useCallback((options: ToastOptions) => {
    toast.info(options.title, {
      description: options.description,
      duration: options.duration ?? 3000,
    })
  }, [])

  const downloadFile = useCallback((filename: string, data: any) => {
    try {
      const element = document.createElement('a')
      const file = new Blob([JSON.stringify(data, null, 2)], {
        type: 'application/json',
      })
      element.href = URL.createObjectURL(file)
      element.download = `${filename}-${Date.now()}.json`
      document.body.appendChild(element)
      element.click()
      document.body.removeChild(element)
      
      showSuccess({
        title: 'Archivo descargado',
        description: `${filename} se descargó correctamente`,
      })
    } catch (error) {
      showError({
        title: 'Error al descargar',
        description: 'No se pudo descargar el archivo',
      })
    }
  }, [showSuccess, showError])

  return {
    navigate,
    showSuccess,
    showError,
    showInfo,
    downloadFile,
  }
}
