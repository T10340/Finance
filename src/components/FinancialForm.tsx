"use client"

import React, { useState, useEffect } from "react"
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export default function FinancialForm() {
  const [revenu, setRevenu] = useState("")
  const [depenses, setDepenses] = useState("")
  const [epargne, setEpargne] = useState("")

  useEffect(() => {
    const savedRevenu = localStorage.getItem("revenu") || "0"
    const savedDepenses = localStorage.getItem("depenses") || "0"
    const savedEpargne = localStorage.getItem("epargne") || "0"

    setRevenu(savedRevenu)
    setDepenses(savedDepenses)
    setEpargne(savedEpargne)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    localStorage.setItem("revenu", revenu)
    localStorage.setItem("depenses", depenses)
    localStorage.setItem("epargne", epargne)

    window.dispatchEvent(new Event("financialsUpdated"))

    toast("Données enregistrées", {
      description: "Les informations financières ont été mises à jour.",
    })
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Saisie Financière</CardTitle>
        <CardDescription>Mettez à jour vos données financières.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="revenu">Revenu</Label>
            <Input
              id="revenu"
              type="number"
              value={revenu}
              onChange={(e) => setRevenu(e.target.value)}
              placeholder="Ex: 5000"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="depenses">Dépenses</Label>
            <Input
              id="depenses"
              type="number"
              value={depenses}
              onChange={(e) => setDepenses(e.target.value)}
              placeholder="Ex: 3000"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="epargne">Épargne</Label>
            <Input
              id="epargne"
              type="number"
              value={epargne}
              onChange={(e) => setEpargne(e.target.value)}
              placeholder="Ex: 2000"
            />
          </div>
          <Button type="submit" className="w-full">
            Enregistrer
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
