"use client"

import { useState } from "react"
import { useI18n } from "@/lib/i18n-context"

export function Footer() {
    const { t } = useI18n()
    const [isModalOpen, setIsModalOpen] = useState(false)

    return (
        <>
            <footer className="w-full border-t border-border bg-card/50 backdrop-blur-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* 左侧：品牌信息 */}
                        <div className="space-y-4">
                            <div className="flex items-center">
                                <span className="text-xl font-bold text-foreground font-mono">
                                    <span className="text-muted-foreground">$</span> CodeBuddy
                                    <span className="terminal-cursor text-primary">_</span>
                                </span>
                            </div>
                            <p className="text-muted-foreground text-sm font-mono">
                                {t("footer.description")}
                            </p>
                            <p className="text-muted-foreground text-xs font-mono">
                                {t("footer.tagline")}
                            </p>
                        </div>

                        {/* 中间：快速链接 */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-foreground font-mono">
                                {t("footer.quickLinks")}
                            </h3>
                            <div className="space-y-2">
                                <a
                                    href="https://cnb.cool/codebuddy/codebuddy-code"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block text-muted-foreground hover:text-primary text-sm font-mono transition-colors"
                                >
                                    {t("footer.docs")}
                                </a>
                            </div>
                        </div>

                        {/* 右侧：联系信息和二维码 */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-foreground font-mono">
                                {t("footer.contact")}
                            </h3>
                            <div className="flex items-start space-x-4">
                                {/* 二维码区域 */}
                                <div className="flex-shrink-0">
                                    <div
                                        className="w-24 h-24 bg-white rounded-lg border border-border flex items-center justify-center p-1 cursor-pointer hover:shadow-lg transition-shadow duration-200"
                                        onClick={() => setIsModalOpen(true)}
                                    >
                                        <img
                                            src="/cli/assets/CLI.png"
                                            alt="QR Code"
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>

                </div>
            </footer>

            {/* 二维码放大模态框 */}
            {isModalOpen && (
                <div
                    className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
                    onClick={() => setIsModalOpen(false)}
                >
                    <div
                        className="bg-white rounded-lg p-6 max-w-sm w-full relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* 关闭按钮 */}
                        <button
                            onClick={() => setIsModalOpen(false)}
                            className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-xl font-bold"
                        >
                            ×
                        </button>

                        {/* 标题 */}
                        <h3 className="text-lg font-semibold text-center mb-4 font-mono">
                            Contact us
                        </h3>

                        {/* 放大的二维码 */}
                        <div className="flex justify-center">
                            <div className="w-64 h-64 bg-white rounded-lg border border-gray-200 flex items-center justify-center p-4">
                                <img
                                    src="/cli/assets/CLI.png"
                                    alt="QR Code"
                                    className="w-full h-full object-contain"
                                />
                            </div>
                        </div>

                        {/* 说明文字 */}
                        <p className="text-center text-sm text-gray-600 mt-4 font-mono">
                            {t("footer.scanQR")} {t("footer.wechatGroup")}
                        </p>
                    </div>
                </div>
            )}
        </>
    )
}
