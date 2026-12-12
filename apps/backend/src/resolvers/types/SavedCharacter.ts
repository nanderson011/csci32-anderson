import { Field, ID, Int, ObjectType } from 'type-graphql'

@ObjectType()
export class SavedCharacter {
  @Field(() => ID)
  character_id!: string

  @Field(() => String)
  name!: string

  @Field(() => Int)
  level!: number

  @Field(() => String)
  sheetData!: string
}
