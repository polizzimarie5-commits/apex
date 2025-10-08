"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Info, X } from "lucide-react"
import ConnectWalletPage from "./connect-wallet-page"

export default function Component() {


  const [showConnectPage, setShowConnectPage] = useState(true)


  if (showConnectPage) {
    return <ConnectWalletPage />
  }

}
