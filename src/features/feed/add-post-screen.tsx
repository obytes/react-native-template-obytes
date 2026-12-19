import { useForm } from '@tanstack/react-form';

import { Stack } from 'expo-router';
import * as React from 'react';
import { showMessage } from 'react-native-flash-message';
import * as z from 'zod';

import {
  Button,
  Input,
  ScreenContent,
  showErrorMessage,
} from '@/components/ui';
import { getFieldError } from '@/components/ui/form-utils';
import { translate } from '@/lib/i18n';
import { useAddPost } from './api';

const schema = z.object({
  title: z.string().min(10, translate('add_post.title_min')),
  body: z.string().min(120, translate('add_post.content_min')),
});

export function AddPostScreen() {
  const { mutate: addPost, isPending } = useAddPost();

  const form = useForm({
    defaultValues: {
      title: '',
      body: '',
    },

    validators: {
      onChange: schema as any,
    },
    onSubmit: ({ value }) => {
      console.log(value);
      addPost(
        { ...value, userId: 1 },
        {
          onSuccess: () => {
            showMessage({
              message: translate('add_post.success'),
              type: 'success',
            });
            // here you can navigate to the post list and refresh the list data
            // queryClient.invalidateQueries(usePosts.getKey());
          },
          onError: () => {
            showErrorMessage(translate('add_post.error'));
          },
        },
      );
    },
  });

  return (
    <>
      <Stack.Screen
        options={{
          title: translate('add_post.title'),
          headerBackTitle: translate('feed.title'),
        }}
      />
      <ScreenContent className="p-4">
        <form.Field
          name="title"
          children={field => (
            <Input
              label={translate('add_post.title_label')}
              testID="title"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChangeText={field.handleChange}
              error={getFieldError(field)}
            />
          )}
        />
        <form.Field
          name="body"
          children={field => (
            <Input
              label={translate('add_post.content_label')}
              multiline
              testID="body-input"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChangeText={field.handleChange}
              error={getFieldError(field)}
            />
          )}
        />
        <form.Subscribe
          selector={state => [state.isSubmitting]}
          children={([isSubmitting]) => (
            <Button
              label={translate('add_post.submit')}
              loading={isPending || isSubmitting}
              onPress={form.handleSubmit}
              testID="add-post-button"
            />
          )}
        />
      </ScreenContent>
    </>
  );
}
