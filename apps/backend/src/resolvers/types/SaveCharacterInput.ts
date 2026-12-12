import { Field, ID, InputType, Int } from 'type-graphql'

@InputType()
export class SaveCharacterInput {
  @Field(() => ID, { nullable: true })
  characterId?: string

  @Field(() => String)
  name!: string

  @Field(() => Int)
  level!: number

  @Field(() => String)
  sheetData!: string
}
