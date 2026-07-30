import { Lightbulb } from 'lucide-react'
import { suggestions } from '../../data/suggestions'
import Button from '../ui/Button'
import Card from '../ui/Card'
import SuggestionCard from './SuggestionCard'

export default function SuggestionsPanel({ onOpenCenter }) {
  return (
    <div className="col-span-12 lg:col-span-4">
      <Card className="h-full p-6">
        <div className="mb-6 flex items-center gap-3">
          <Lightbulb className="h-6 w-6 text-primary" />
          <h3 className="text-xl font-bold text-white">Sugestões inteligentes</h3>
        </div>
        <div className="space-y-4">
          {suggestions.map((suggestion) => (
            <SuggestionCard key={suggestion.title} suggestion={suggestion} />
          ))}
        </div>
        <Button className="mt-6 w-full" onClick={onOpenCenter} variant="secondary">
          Ver todas as sugestões
        </Button>
      </Card>
    </div>
  )
}
