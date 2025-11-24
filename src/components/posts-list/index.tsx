import { getPayload } from 'payload'
import config from '@payload-config'
import { Avatar, Box, Card, Flex, Heading, Text } from '@chakra-ui/react'
import { User } from '@/payload-types'

export default async function PostsList() {
  const posts = await (
    await getPayload({ config })
  ).find({
    collection: 'posts',
    limit: 10,
  })

  console.log('PostsList posts:', posts)

  return (
    <Box mt="8">
      <Heading as="h1" size="2xl" mb="4">
        Latest News
      </Heading>

      <Flex direction="column" gap="2">
        {posts.docs.map((post) => (
          <Card.Root key={post.id} size="sm">
            <Card.Header>
              <Card.Title>{post.title}</Card.Title>
            </Card.Header>
            <Card.Body>
              <Flex align="center">
                <Avatar.Root size="xs">
                  <Avatar.Fallback name={(post.createdBy as User).fullName!} />
                </Avatar.Root>

                <Text ml="2" fontSize="sm" color="fg.subtle">
                  {(post.createdBy as User).fullName}
                </Text>
              </Flex>
            </Card.Body>
          </Card.Root>
        ))}
      </Flex>
    </Box>
  )
}
