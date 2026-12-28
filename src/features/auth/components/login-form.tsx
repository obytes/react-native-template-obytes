import { useForm } from '@tanstack/react-form';

import * as React from 'react';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import * as z from 'zod';

import { Button, Input, ScreenContent, Text, View } from '@/components/ui';
import { getFieldError } from '@/components/ui/form-utils';
import { translate } from '@/lib/i18n';

const schema = z.object({
  name: z.string().optional(),
  email: z
    .string({
      message: translate('login.email_required'),
    })
    .min(1, translate('login.email_required'))
    .email(translate('login.email_invalid')),
  password: z
    .string({
      message: translate('login.password_required'),
    })
    .min(1, translate('login.password_required'))
    .min(6, translate('login.password_min')),
});

export type FormType = z.infer<typeof schema>;

export type LoginFormProps = {
  onSubmit?: (data: FormType) => void;
};

export function LoginForm({ onSubmit = () => {} }: LoginFormProps) {
  const form = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },

    validators: {
      onChange: schema as any,
    },
    onSubmit: async ({ value }) => {
      onSubmit(value);
    },
  });

  return (
    <KeyboardAwareScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
      // Keeps the login button visible below the focused input.
      bottomOffset={80}
    >
      <ScreenContent className="justify-center p-4">
        <View className="items-center justify-center">
          <Text
            testID="form-title"
            tx="login.title"
            className="pb-6 text-center text-4xl font-bold"
          />

          <Text
            tx="login.description"
            className="mb-6 max-w-xs text-center text-gray-500"
          />
        </View>

        <form.Field
          name="name"
          children={field => (
            <Input
              testID="name"
              label={translate('login.name')}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChangeText={field.handleChange}
              error={getFieldError(field)}
            />
          )}
        />

        <form.Field
          name="email"
          children={field => (
            <Input
              testID="email-input"
              label={translate('login.email')}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChangeText={field.handleChange}
              error={getFieldError(field)}
            />
          )}
        />

        <form.Field
          name="password"
          children={field => (
            <Input
              testID="password-input"
              label={translate('login.password')}
              placeholder="***"
              secureTextEntry={true}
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
              testID="login-button"
              label={translate('login.submit')}
              onPress={form.handleSubmit}
              loading={isSubmitting}
            />
          )}
        />
      </ScreenContent>
    </KeyboardAwareScrollView>
  );
}
