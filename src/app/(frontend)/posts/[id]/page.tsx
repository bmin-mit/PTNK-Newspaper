import { Avatar, Box, DataList, Flex, Heading, Separator, Text } from '@chakra-ui/react'
import { getPayload } from 'payload'
import config from '@payload-config'
import { User } from '@/payload-types'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { Prose } from '@/components/ui/prose'

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const post = await (
    await getPayload({ config })
  ).findByID({
    collection: 'posts',
    id: String((await params).id),
  })
  return (
    <Box my="8">
      <Heading as="h1" size="2xl" mb="4">
        {post.title}
      </Heading>

      <DataList.Root orientation="horizontal" mb="8">
        <DataList.Item>
          <DataList.ItemLabel>Author</DataList.ItemLabel>
          <DataList.ItemValue>
            <Flex align="center">
              <Avatar.Root size="xs">
                <Avatar.Fallback name={(post.createdBy as User).fullName!} />
              </Avatar.Root>

              <Text ml="2" fontSize="sm" color="fg.subtle">
                {(post.createdBy as User).fullName}
              </Text>
            </Flex>
          </DataList.ItemValue>
        </DataList.Item>

        <DataList.Item>
          <DataList.ItemLabel>Publish at</DataList.ItemLabel>
          <DataList.ItemValue>{new Date(post.createdAt).toLocaleDateString()}</DataList.ItemValue>
        </DataList.Item>

        <DataList.Item>
          <DataList.ItemLabel>Updated at</DataList.ItemLabel>
          <DataList.ItemValue>{new Date(post.updatedAt).toLocaleDateString()}</DataList.ItemValue>
        </DataList.Item>
      </DataList.Root>

      <Separator mb="8" />

      <Prose>
        <RichText data={post.content} />
      </Prose>
    </Box>
  )
}
