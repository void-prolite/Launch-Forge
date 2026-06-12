import React from 'react'
import { motion } from 'framer-motion'

const SkeletonCard = ({ className = '' }) => (
  <div className={`bg-bg-surface border border-white/10 rounded-2xl overflow-hidden ${className}`}>
    <div className="bg-bg-surface animate-pulse">
      <div className="h-full bg-gradient-to-r from-white/5 via-white/10 to-white/5 bg-[length:200%_100%] animate-shimmer" />
    </div>
  </div>
)

const SkeletonLine = ({ width = '100%', height = '16px' }) => (
  <div
    className="bg-bg-surface rounded animate-pulse"
    style={{ width, height }}
  />
)

const SkeletonAvatar = ({ size = '48px' }) => (
  <div
    className="bg-bg-surface rounded-full animate-pulse"
    style={{ width: size, height: size }}
  />
)

export const SkeletonDashboard = () => (
  <div className="bg-bg-surface border border-white/10 rounded-[30px] p-8">
    <div className="flex justify-between items-start mb-8">
      <div>
        <SkeletonLine width="120px" height="14px" className="mb-3" />
        <SkeletonLine width="200px" height="28px" />
      </div>
      <SkeletonLine width="60px" height="32px" className="rounded-full" />
    </div>

    <div className="bg-bg-surface border border-white/10 rounded-2xl p-6 mb-4">
      <div className="flex justify-between text-sm mb-3">
        <SkeletonLine width="100px" height="14px" />
        <SkeletonLine width="40px" height="14px" />
      </div>
      <div className="h-2 bg-bg-surface rounded-full overflow-hidden">
        <div className="h-full w-[60%] bg-bg-surface rounded-full" />
      </div>
    </div>

    <div className="grid grid-cols-2 gap-4 mb-4">
      <div className="bg-bg-surface border border-white/10 rounded-2xl p-6">
        <SkeletonLine width="80px" height="14px" className="mb-2" />
        <SkeletonLine width="60px" height="36px" />
      </div>
      <div className="bg-bg-surface border border-white/10 rounded-2xl p-6">
        <SkeletonLine width="100px" height="14px" className="mb-2" />
        <SkeletonLine width="50px" height="36px" />
      </div>
    </div>

    <div className="bg-bg-surface border border-white/10 rounded-2xl p-6">
      <SkeletonLine width="100px" height="14px" className="mb-4" />
      <div className="h-20">
        <div className="h-full w-full bg-gradient-to-r from-white/5 via-white/10 to-white/5 bg-[length:200%_100%] animate-shimmer rounded" />
      </div>
    </div>
  </div>
)

export const SkeletonFeatureCard = () => (
  <div className="bg-bg-surface border border-white/10 rounded-3xl p-8">
    <div className="w-14 h-14 rounded-2xl bg-bg-surface mb-6" />
    <SkeletonLine width="60%" height="24px" className="mb-3" />
    <div className="space-y-2">
      <SkeletonLine width="100%" height="14px" />
      <SkeletonLine width="90%" height="14px" />
      <SkeletonLine width="95%" height="14px" />
    </div>
  </div>
)

export const SkeletonTestimonialCard = () => (
  <div className="bg-bg-surface border border-white/10 backdrop-blur-sm rounded-[28px] p-8">
    <div className="flex items-center gap-4 mb-6">
      <SkeletonAvatar size="48px" />
      <div>
        <SkeletonLine width="120px" height="16px" />
        <SkeletonLine width="80px" height="12px" className="mt-1" />
      </div>
    </div>
    <SkeletonLine width="100%" height="14px" className="mb-2" />
    <SkeletonLine width="100%" height="14px" className="mb-2" />
    <SkeletonLine width="70%" height="14px" />
  </div>
)

export const SkeletonPricingCard = () => (
  <div className="relative bg-bg-surface border border-white/10 rounded-[30px] p-12">
    <div className="text-center mb-8">
      <SkeletonLine width="100px" height="24px" className="mx-auto mb-4" />
      <SkeletonLine width="80px" height="48px" className="mx-auto" />
    </div>
    <div className="grid sm:grid-cols-2 gap-4 mb-8">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          <div className="w-4 h-4 bg-bg-surface rounded-full" />
          <SkeletonLine width={`${70 + Math.random() * 30}%`} height="14px" />
        </div>
      ))}
    </div>
    <SkeletonLine width="100%" height="56px" className="rounded-2xl" />
  </div>
)

const SkeletonPage = () => (
  <div className="min-h-screen bg-bg-surface relative">
    {/* Nav skeleton */}
    <header className="fixed top-0 left-0 right-0 z-50 bg-bg-surface/80 backdrop-blur-md border-b border-white/10 py-3">
      <div className="max-w-7xl mx-auto px-6 md:px-16 flex items-center justify-between">
        <SkeletonLine width="120px" height="40px" className="rounded" />
        <div className="hidden md:flex items-center gap-8">
          <SkeletonLine width="60px" height="16px" />
          <SkeletonLine width="60px" height="16px" />
          <SkeletonLine width="40px" height="16px" />
        </div>
        <SkeletonLine width="100px" height="40px" className="rounded-full" />
      </div>
    </header>

    {/* Hero skeleton */}
    <section className="pt-40 pb-24 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <SkeletonLine width="200px" height="32px" className="rounded-full mb-8" />
          <SkeletonLine width="90%" height="56px" className="mb-4" />
          <SkeletonLine width="70%" height="56px" className="mb-6" />
          <SkeletonLine width="100%" height="20px" className="mb-2" />
          <SkeletonLine width="85%" height="20px" className="mb-10" />
          <div className="flex gap-4 mb-12">
            <SkeletonLine width="180px" height="56px" className="rounded-2xl" />
            <SkeletonLine width="180px" height="56px" className="rounded-2xl" />
          </div>
          <div className="flex gap-10">
            <div><SkeletonLine width="60px" height="40px" className="mb-2" /><SkeletonLine width="100px" height="14px" /></div>
            <div><SkeletonLine width="60px" height="40px" className="mb-2" /><SkeletonLine width="80px" height="14px" /></div>
            <div><SkeletonLine width="60px" height="40px" className="mb-2" /><SkeletonLine width="90px" height="14px" /></div>
          </div>
        </div>
        <div className="hidden lg:block">
          <SkeletonDashboard />
        </div>
      </div>
    </section>

    {/* Features skeleton */}
    <section className="py-32 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <SkeletonLine width="300px" height="48px" className="mx-auto mb-4" />
          <SkeletonLine width="400px" height="20px" className="mx-auto" />
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => <SkeletonFeatureCard key={i} />)}
        </div>
      </div>
    </section>
  </div>
)

export default SkeletonPage